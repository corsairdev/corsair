import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

/**
 * Microsoft Entra ID. The delegated sign-in uses the `common` authority, as
 * `packages/outlook` and `packages/powerbi` do; app-only tokens are minted at
 * the customer's own directory.
 */
export const MICROSOFT_LOGIN_HOST = 'https://login.microsoftonline.com';
export const MICROSOFT_AUTHORIZE_URL = `${MICROSOFT_LOGIN_HOST}/common/oauth2/v2.0/authorize`;
export const MICROSOFT_TOKEN_URL = `${MICROSOFT_LOGIN_HOST}/common/oauth2/v2.0/token`;

/** The Fabric API's resource: every Fabric scope starts with it. */
export const FABRIC_RESOURCE = 'https://api.fabric.microsoft.com';

/**
 * The delegated scopes the sign-in asks for. Fabric accepts the generic item
 * scopes in place of each item type's own ("Item.ReadWrite.All or
 * Lakehouse.ReadWrite.All"), so these cover every operation except the admin
 * ones. Tenant.ReadWrite.All (the admin operations) needs a Fabric
 * administrator and admin consent, so it is asked for only with the
 * `adminScopes` option (`FABRIC_ADMIN_SCOPE`).
 *
 * Microsoft's docs name Domain.Read.All and Tag.Read.All for the domain and tag
 * reads, but Entra has neither (AADSTS650053, checked 2026-12-19), and one
 * unknown scope fails the whole sign-in. Don't add them back.
 */
export const FABRIC_SCOPES = [
	'Workspace.ReadWrite.All',
	'Workspace.GitCommit.All',
	'Workspace.GitUpdate.All',
	'Item.ReadWrite.All',
	'Item.Execute.All',
	'Item.Reshare.All',
	'Item.ExternalDataShare.All',
	'Item.Audit.All',
	'ItemMetadata.ReadWrite.All',
	'Capacity.ReadWrite.All',
	'Connection.ReadWrite.All',
	'Gateway.ReadWrite.All',
	'Pipeline.ReadWrite.All',
	'Pipeline.Deploy',
	'OneLake.ReadWrite.All',
	'Warehouse.Restore.All',
	'Catalog.Read.All',
	'CatalogMirroring.Read.All',
	'DatabricksCatalog.Read.All',
	'MicrosoftIQ.Read.All',
	'ExternalDataShare.Accept.All',
].map((scope) => `${FABRIC_RESOURCE}/${scope}`);

/** The admin operations' scope: needs a Fabric administrator's consent. */
export const FABRIC_ADMIN_SCOPE = `${FABRIC_RESOURCE}/Tenant.ReadWrite.All`;

/** A Microsoft Entra directory (tenant) id: a GUID or a verified domain. */
const DIRECTORY_ID =
	/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+)$/i;

/** Authorities that name no single directory: an app-only token needs one. */
const MULTI_TENANT_AUTHORITIES = new Set([
	'common',
	'organizations',
	'consumers',
]);

export function fabricTokenUrl(directoryId: string): string {
	const id = directoryId.trim();
	if (
		!DIRECTORY_ID.test(id) ||
		MULTI_TENANT_AUTHORITIES.has(id.toLowerCase())
	) {
		throw new Error(
			'Fabric directory_id must be the Microsoft Entra tenant id (a GUID) or a verified domain such as contoso.onmicrosoft.com',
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

export type FabricAppCredential = {
	directoryId: string;
	clientId: string;
	clientSecret: string;
};

type Token = { accessToken: string; expiresAt: number };

function sameCredential(
	a: FabricAppCredential,
	b: FabricAppCredential,
): boolean {
	return (
		a.directoryId === b.directoryId &&
		a.clientId === b.clientId &&
		a.clientSecret === b.clientSecret
	);
}

/**
 * Entra's reason for a refused token request, with its code and without the
 * trace and correlation ids, timestamps or the client id it quotes back
 * (Y75): `AADSTS7000215: Invalid client secret provided. (invalid_client)`.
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
 * Service principal sign-in: the OAuth 2.0 client credentials grant at the
 * customer's directory, scope `https://api.fabric.microsoft.com/.default`.
 * The tenant's Fabric admin must allow service principals to use Fabric APIs,
 * and the service principal needs a workspace role (or admin API access for
 * the admin operations). The token lasts about an hour (`expires_in`).
 */
async function mint(credential: FabricAppCredential): Promise<Token> {
	const response = await fetch(fabricTokenUrl(credential.directoryId), {
		method: 'POST',
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: credential.clientId,
			client_secret: credential.clientSecret,
			scope: `${FABRIC_RESOURCE}/.default`,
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
		// 400/401 (a wrong secret, an unknown app, a directory the app isn't in):
		// ask the account to connect again, with Entra's reason.
		if (response.status === 400 || response.status === 401) {
			const error = new AuthMissingError('microsoftfabric', 'api_key');
			if (reason) error.message = `${error.message} Microsoft Entra: ${reason}`;
			throw error;
		}
		throw new Error(
			`Microsoft Entra token request failed with HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		);
	}
	const parsed = tokenResponse.safeParse(body);
	if (!parsed.success) {
		throw new Error('Invalid Microsoft Entra token response');
	}
	return {
		accessToken: parsed.data.access_token,
		expiresAt: Date.now() + parsed.data.expires_in * 1000,
	};
}

/** Every resolver's way to drop a token Fabric refused (`forgetMicrosoftFabricToken`). */
const forgetters = new Set<(accessToken: string) => void>();

/**
 * Drops a token Fabric answered 401 to (revoked, a deleted or rotated
 * secret), so the next call mints a new one instead of reusing it until it
 * expires (Y63).
 */
export function forgetMicrosoftFabricToken(accessToken: string): void {
	for (const drop of forgetters) drop(accessToken);
}

/**
 * Keeps one app-only token per tenant and mints a new one five minutes before
 * it expires, when the directory, client id or secret changes, when Fabric refused it (`forgetMicrosoftFabricToken`), or when
 * `fresh` asks for one (core's one-time refresh after a 401). Concurrent
 * calls share one token request; a failed one is removed, so a later call
 * tries again.
 */
export function createFabricTokenResolver() {
	const cache = new Map<
		string,
		{ credential: FabricAppCredential; next: Promise<Token> }
	>();
	/** Which tenant a minted token belongs to, to drop it when Fabric refuses it. */
	const tenantOf = new Map<string, string>();
	forgetters.add((accessToken) => {
		const tenant = tenantOf.get(accessToken);
		if (tenant === undefined) return;
		tenantOf.delete(accessToken);
		cache.delete(tenant);
	});
	return async function resolve(
		tenant: string,
		credential: FabricAppCredential,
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
