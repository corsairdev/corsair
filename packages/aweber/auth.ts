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

/** The sign-in lookup's failure: it names the repair. */
class UnroutedAccountError extends Error {
	override name = 'UnroutedAccountError';
}

/**
 * Says why the account has no `account_uuid` (its webhooks are parked as
 * unrouted) and how to repair it. The reason holds no token or account data.
 */
function unrouted(reason: string): UnroutedAccountError {
	return new UnroutedAccountError(
		`AWeber: couldn't read the account UUID after sign-in (${reason}). This account's webhook deliveries are parked as unrouted until keys.set_account_uuid stores it (accounts.get \`uuid\`) or the account reconnects.`,
	);
}

/** Waits between the sign-in lookup's tries; tests replace it. */
export const aweberTenantLinkDeps: { wait: (ms: number) => Promise<void> } = {
	wait: (ms) => new Promise((done) => setTimeout(done, ms)),
};

/** Tries of the sign-in lookup: a 429, a 5xx, AWeber's 403 rate limit or a dropped connection is tried again. */
const LOOKUP_TRIES = 3;

/**
 * After a sign-in, reads the connected account's UUID (accounts.list holds a
 * single entry for the AWeber customer account) and stores it as the
 * account's `account_uuid`, the id every webhook delivery names in `account`.
 * A 429, a 5xx, AWeber's 403 "Rate Limit Error" or a dropped connection is
 * tried again, three tries at most, 1 then 2 seconds apart (Y104). Then it
 * fails with the reason and the repair; core logs that and the connection
 * stays, and until the UUID is stored this account's deliveries are parked as
 * unrouted, never handed to another tenant or the default one.
 */
export async function resolveAWeberTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	const accessToken = tokens.access_token;
	if (!accessToken) return null;
	for (let attempt = 1; ; attempt++) {
		let reason: string;
		let retryable: boolean;
		try {
			const response = await fetch(`${AWEBER_API_BASE}/accounts`, {
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${accessToken}`,
				},
				credentials: 'omit',
				signal: AbortSignal.timeout(10_000),
			});
			if (response.ok) {
				const body = (await response.json()) as {
					entries?: { uuid?: unknown }[];
				};
				const uuid = accountUuidOf(body.entries?.[0]?.uuid);
				if (uuid) return { linkType: AWEBER_TENANT_LINK, externalId: uuid };
				throw unrouted('accounts held no account UUID');
			}
			reason = `accounts answered ${response.status}`;
			retryable =
				response.status === 429 ||
				response.status >= 500 ||
				(response.status === 403 && /rate limit/i.test(await response.text()));
		} catch (error) {
			if (error instanceof UnroutedAccountError) throw error;
			// A dropped connection or a timeout: the error's name only, never its text.
			reason = error instanceof Error ? error.name : 'the call failed';
			retryable = true;
		}
		if (!retryable || attempt >= LOOKUP_TRIES) throw unrouted(reason);
		await aweberTenantLinkDeps.wait(1000 * 2 ** (attempt - 1));
	}
}
