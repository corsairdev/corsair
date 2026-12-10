import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

/**
 * Microsoft Entra ID (the Microsoft identity platform), the sign-in service
 * for every Dataverse environment in Microsoft's commercial cloud and GCC.
 * The delegated sign-in uses the `common` authority, as `packages/outlook`
 * does; app-only tokens are minted at the customer's own directory.
 */
export const MICROSOFT_LOGIN_HOST = 'https://login.microsoftonline.com';
export const MICROSOFT_AUTHORIZE_URL = `${MICROSOFT_LOGIN_HOST}/common/oauth2/v2.0/authorize`;
export const MICROSOFT_TOKEN_URL = `${MICROSOFT_LOGIN_HOST}/common/oauth2/v2.0/token`;

/**
 * The sign-in scope. A sign-in link is the same for every environment, so it
 * asks for Dynamics CRM's `user_impersonation` permission on the Global
 * Discovery Service (the one Dynamics CRM resource every environment shares).
 * Entra refresh tokens are not tied to one resource ("a client can use a
 * refresh token to acquire access tokens across any combination of resource
 * and tenant where it has permission to do so"), so the plugin trades it for
 * a token for the account's own environment (`<environment-url>/user_impersonation`)
 * before the first call.
 */
export const DATAVERSE_SIGN_IN_SCOPES = [
	'https://globaldisco.crm.dynamics.com/user_impersonation',
	'offline_access',
];

/** The Web API version every call uses. */
export const DATAVERSE_API_PATH = '/api/data/v9.2';

/**
 * A Dataverse environment URL in Microsoft's commercial cloud or GCC:
 * `https://<org>.crm<N>.dynamics.com` (N is the region: none for North
 * America, 4 for Europe, 9 for GCC...), with or without `.api`. Sovereign
 * clouds (GCC High, DoD, China) sign in at other Entra hosts and are not
 * supported.
 */
const ENVIRONMENT_HOST =
	/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.(?:api\.)?crm(?:[2-9]|1[0-9]|2[0-9])?\.dynamics\.com$/;

/**
 * The environment's origin (`https://contoso.crm.dynamics.com`) from what the
 * account stored. A trailing slash or `/api/data/v9.x` is dropped. Anything
 * that isn't an https Dataverse host is refused: the plugin sends the
 * account's access token there.
 */
export function dataverseEnvironmentOrigin(value: string): string {
	let url: URL;
	try {
		url = new URL(value.trim());
	} catch {
		throw new Error(
			'Dataverse environment_url must be a URL such as https://contoso.crm.dynamics.com',
		);
	}
	const host = url.hostname.toLowerCase();
	if (
		url.protocol !== 'https:' ||
		url.port !== '' ||
		url.username !== '' ||
		url.password !== '' ||
		!ENVIRONMENT_HOST.test(host) ||
		!/^\/?(?:api\/data\/v9\.\d\/?)?$/.test(url.pathname) ||
		url.search !== '' ||
		url.hash !== ''
	) {
		throw new Error(
			'Dataverse environment_url must be an https://<org>.crm<region>.dynamics.com address (Power Platform admin center > Environments > Environment URL)',
		);
	}
	return `https://${host}`;
}

/** A Microsoft Entra directory (tenant) id: a GUID or a verified domain. */
const DIRECTORY_ID =
	/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+)$/i;

/** Authorities that name no single directory: an app-only token needs one. */
const MULTI_TENANT_AUTHORITIES = new Set([
	'common',
	'organizations',
	'consumers',
]);

export function dataverseTokenUrl(directoryId: string): string {
	const id = directoryId.trim();
	if (
		!DIRECTORY_ID.test(id) ||
		MULTI_TENANT_AUTHORITIES.has(id.toLowerCase())
	) {
		throw new Error(
			'Dataverse directory_id must be the Microsoft Entra tenant id (a GUID) or a verified domain such as contoso.onmicrosoft.com',
		);
	}
	return `${MICROSOFT_LOGIN_HOST}/${encodeURIComponent(id)}/oauth2/v2.0/token`;
}

/** A cached token is replaced this long before it expires. */
const REFRESH_MARGIN_MS = 5 * 60_000;

/** How many tenants keep a cached token; the oldest goes first. */
const MAX_CACHED_TENANTS = 256;

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.coerce.number().positive(),
});

const tokenError = z
	.object({
		error: z.string().optional(),
		error_description: z.string().optional(),
	})
	.passthrough();

export type DataverseAppCredential = {
	environmentOrigin: string;
	directoryId: string;
	clientId: string;
	clientSecret: string;
};

type Token = { accessToken: string; expiresAt: number };

function sameCredential(
	a: DataverseAppCredential,
	b: DataverseAppCredential,
): boolean {
	return (
		a.environmentOrigin === b.environmentOrigin &&
		a.directoryId === b.directoryId &&
		a.clientId === b.clientId &&
		a.clientSecret === b.clientSecret
	);
}

/**
 * Entra's reason for a refused token request, without the trace and
 * correlation ids, timestamps or the client id it quotes back:
 * `AADSTS7000215: Invalid client secret provided.`
 */
// `unknown` because the token endpoint's error body is untrusted JSON.
export function entraReason(
	body: unknown,
	clientId: string,
): string | undefined {
	const parsed = tokenError.safeParse(body);
	if (!parsed.success) return undefined;
	const description = parsed.data.error_description
		?.split(/\r?\n/)[0]
		?.replace(/\s*Trace ID:.*$/i, '')
		.replaceAll(clientId, '[client id]')
		.trim();
	const code = parsed.data.error;
	if (description && code) return `${description} (${code})`;
	return description || code;
}

/**
 * Server-to-server sign-in ("Connect as an app"): the OAuth 2.0 client
 * credentials grant at the customer's directory, scope
 * `<environment-url>/.default`. The app needs an application user in the
 * environment with a security role; the token lasts about an hour
 * (`expires_in`).
 */
async function mint(credential: DataverseAppCredential): Promise<Token> {
	const response = await fetch(dataverseTokenUrl(credential.directoryId), {
		method: 'POST',
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: credential.clientId,
			client_secret: credential.clientSecret,
			scope: `${credential.environmentOrigin}/.default`,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Microsoft Entra token endpoint');
	});
	// `unknown` because the body is untrusted JSON until parsed.
	const body: unknown = await response.json().catch(() => undefined);
	if (!response.ok) {
		const reason = entraReason(body, credential.clientId);
		// 400 invalid_client / unauthorized_client / invalid_request (a wrong
		// secret, an unknown app, a directory the app isn't in) and 401: ask the
		// account to connect again, with Entra's reason.
		if (response.status === 400 || response.status === 401) {
			const error = new AuthMissingError('microsoftdataverse', 'api_key');
			if (reason) error.message = `${error.message} Microsoft Entra: ${reason}`;
			throw error;
		}
		throw new Error(
			`Microsoft Entra token request failed with HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		);
	}
	const parsed = tokenResponse.safeParse(body);
	if (!parsed.success)
		throw new Error('Invalid Microsoft Entra token response');
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/** Every resolver's way to drop a token Dataverse refused (`forgetDataverseToken`). */
const forgetters = new Set<(accessToken: string) => void>();

/**
 * Drops a token Dataverse answered 401 to (revoked, a rotated secret), so the
 * next call mints a new one instead of reusing it until it expires (Y63).
 */
export function forgetDataverseToken(accessToken: string): void {
	for (const drop of forgetters) drop(accessToken);
}

/**
 * Keeps one app-only token per tenant and mints a new one five minutes before
 * it expires, when the environment, directory, client id or secret changes,
 * when Dataverse refused it (`forgetDataverseToken`), or when `fresh` asks
 * for one (core's one-time refresh after a 401). Concurrent calls share one
 * token request; a failed one is removed, so a later call tries again.
 */
export function createDataverseTokenResolver() {
	const cache = new Map<
		string,
		{ credential: DataverseAppCredential; next: Promise<Token> }
	>();
	/** Which tenant a minted token belongs to, to drop it when Dataverse refuses it. */
	const tenantOf = new Map<string, string>();
	forgetters.add((accessToken) => {
		const tenant = tenantOf.get(accessToken);
		if (tenant === undefined) return;
		tenantOf.delete(accessToken);
		cache.delete(tenant);
	});
	return async function resolve(
		tenant: string,
		credential: DataverseAppCredential,
		fresh = false,
	): Promise<string> {
		if (fresh) cache.delete(tenant);
		for (;;) {
			const cached = cache.get(tenant);
			if (cached && sameCredential(cached.credential, credential)) {
				const token = await cached.next;
				if (token.expiresAt > Date.now() + REFRESH_MARGIN_MS) {
					return token.accessToken;
				}
				if (cache.get(tenant) !== cached) continue;
			}
			const entry = { credential, next: mint(credential) };
			cache.delete(tenant);
			cache.set(tenant, entry);
			if (cache.size > MAX_CACHED_TENANTS) {
				const oldest = cache.keys().next().value;
				if (oldest !== undefined) cache.delete(oldest);
			}
			try {
				const { accessToken } = await entry.next;
				tenantOf.set(accessToken, tenant);
				if (tenantOf.size > MAX_CACHED_TENANTS) {
					const oldest = tenantOf.keys().next().value;
					if (oldest !== undefined) tenantOf.delete(oldest);
				}
				return accessToken;
			} catch (error) {
				if (cache.get(tenant) === entry) cache.delete(tenant);
				throw error;
			}
		}
	};
}

/**
 * Whether an access token was issued for this environment, read from its
 * `aud` claim (Dataverse tokens are JWTs whose audience is the environment
 * URL). `undefined` when the token can't be read, which is then used as is.
 */
export function tokenFitsEnvironment(
	token: string,
	environmentOrigin: string,
): boolean | undefined {
	const payload = token.split('.')[1];
	if (!payload) return undefined;
	try {
		const claims = JSON.parse(
			Buffer.from(payload, 'base64url').toString('utf8'),
		) as { aud?: unknown };
		if (typeof claims.aud !== 'string') return undefined;
		// `contoso.api.crm.dynamics.com` and `contoso.crm.dynamics.com` are one environment.
		const host = (url: string) =>
			new URL(url).hostname.toLowerCase().replace('.api.crm', '.crm');
		return host(claims.aud) === host(environmentOrigin);
	} catch {
		return undefined;
	}
}
