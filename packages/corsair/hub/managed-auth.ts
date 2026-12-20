import { AuthMissingError } from '../core/auth/errors/auth-missing';
import { cacheRefreshedTokens } from '../core/auth/oauth-token-cache';
import { refreshFlight } from '../core/auth/single-flight';
import type { AccountKeyManagerFor } from '../core/auth/types';
import { hubApiPost } from './client/http';
import { parseOAuthRefreshResponse } from './contracts/connect-api';
import type { HubConfig } from './types';

const TOKEN_REFRESH_BUFFER_SECONDS = 5 * 60;

export type ManagedAuthContext = {
	keys: AccountKeyManagerFor<'managed'>;
	hub: HubConfig;
	plugin: string;
	tenantId: string;
};

export type ManagedAccessTokenResult = {
	accessToken: string;
	expiresAt: number;
	refreshed: boolean;
};

// Plugin key builders pass the same per-request context from lookup to
// attachManagedRefreshAuth. Never bind the long-lived key manager itself.
const resolvedAccounts = new WeakMap<ManagedAuthContext, string>();

// Returns a valid access token for a managed OAuth connection.
// Uses cached credentials when still valid; otherwise refreshes via the hub.
export async function getManagedAccessToken(
	ctx: ManagedAuthContext,
	options?: { forceRefresh?: boolean },
): Promise<ManagedAccessTokenResult> {
	return resolveToken(ctx, options?.forceRefresh ?? false);
}

async function resolveToken(
	ctx: ManagedAuthContext,
	forceRefresh: boolean,
	expectedAccountId?: string,
): Promise<ManagedAccessTokenResult> {
	const { keys, hub, plugin, tenantId } = ctx;

	// Dedupe concurrent calls on this store into one flight. Keyed before any
	// async read so two callers share a single execution — and, when a refresh is
	// needed, one stateless Hub mint. Forced (401) refreshes share the same key as
	// routine ones so a 401 retry racing an expiry refresh can't spend a rotating
	// refresh_token twice.
	const flightKey = `managed:${plugin}:${tenantId}`;
	// The unscoped manager can select a new default between lookups. Bind
	// only this request, including any rejoin, to its first account.
	let accountId = expectedAccountId;
	const checkAccount = (id: string) => {
		accountId ??= id;
		if (accountId !== id) {
			throw new Error('Managed account changed during refresh');
		}
	};
	const resolve = async (
		selection: Promise<string> | undefined,
	): Promise<ManagedAccessTokenResult> => {
		const [accessToken, expiresAt, refreshToken, readId, selectedId] =
			await Promise.all([
				keys.get_access_token(),
				keys.get_expires_at(),
				keys.get_refresh_token(),
				keys.getManagedAccountId?.(),
				selection,
			]);
		if (selectedId !== undefined) checkAccount(selectedId);
		if (readId !== undefined) checkAccount(readId);

		if (!accessToken && !refreshToken) {
			throw new AuthMissingError(plugin, 'managed');
		}

		const now = Math.floor(Date.now() / 1000);
		if (
			!forceRefresh &&
			accessToken &&
			expiresAt &&
			Number(expiresAt) > now + TOKEN_REFRESH_BUFFER_SECONDS
		) {
			return { accessToken, expiresAt: Number(expiresAt), refreshed: false };
		}

		// Non-expiring tokens may have no refresh token — keep using the access
		// token while still valid. If expired (or due for refresh), fall through to
		// the hub, which may still hold a refresh token even when local storage does not.
		if (!refreshToken && accessToken && !forceRefresh) {
			const expiresAtSeconds = expiresAt ? Number(expiresAt) : null;
			const tokenStillUsable =
				expiresAtSeconds === null ||
				expiresAtSeconds > now + TOKEN_REFRESH_BUFFER_SECONDS;

			if (tokenStillUsable) {
				return {
					accessToken,
					expiresAt: expiresAtSeconds ?? now + 3600,
					refreshed: false,
				};
			}
		}

		// Without a local refresh_token the Hub has nothing to mint from either —
		// it no longer stores managed tokens — so a refresh is impossible. Surface
		// it as a reconnect instead of a doomed token-less Hub call.
		if (!refreshToken) {
			throw new AuthMissingError(plugin, 'managed');
		}

		const tokens = await refreshManagedTokensFromHub(
			hub,
			plugin,
			tenantId,
			refreshToken,
		);
		if (!keys.saveManagedTokens) {
			// Legacy stores have no transaction. Catch reconnects that finished
			// during the Hub request before issuing any individual setters.
			const [currentAccess, currentRefresh, currentId] = await Promise.all([
				keys.get_access_token(),
				keys.get_refresh_token(),
				keys.getManagedAccountId?.(),
			]);
			if (currentId !== undefined) checkAccount(currentId);
			if (currentRefresh !== refreshToken) {
				throw new Error('Managed credentials changed during refresh');
			}
			if (currentAccess !== accessToken) {
				// Access-only reconnects may still rely on the token Hub just
				// spent. Only advance that token, never restore a cleared login.
				if (currentAccess && tokens.refresh_token) {
					await keys.set_refresh_token(tokens.refresh_token);
				}
				throw new Error('Managed credentials changed during refresh');
			}
		}
		const nextExpiresAt = await cacheRefreshedTokens(keys, tokens, expiresAt, {
			accountId,
			accessToken,
			refreshToken,
		});
		return {
			accessToken: tokens.access_token,
			expiresAt: nextExpiresAt,
			refreshed: true,
		};
	};

	// A 401 retry can join a routine read that only returns the cached token.
	// Rejoin on the same key until a caller actually renews it. A separate key
	// could spend the rotating refresh token twice.
	const attempt = async () => {
		// A custom single_flight may ignore checkAccount. Include the row
		// that supplied the result so every joiner binds it before retrying.
		const selection = keys.getManagedAccountId?.();
		const [selectedId, shared] = await Promise.all([
			selection,
			refreshFlight(
				keys,
				flightKey,
				async () => ({
					result: await resolve(selection),
					accountId,
				}),
				checkAccount,
			),
		]);
		if (selectedId !== undefined) checkAccount(selectedId);
		if (shared.accountId !== undefined) checkAccount(shared.accountId);
		return shared.result;
	};
	let result = await attempt();
	while (forceRefresh && !result.refreshed) {
		result = await attempt();
	}
	if (!forceRefresh && accountId !== undefined) {
		resolvedAccounts.set(ctx, accountId);
	}
	return result;
}

function isManagedConnectionMissingOnHub(message: string): boolean {
	return (
		message.includes('Managed OAuth connection not found') ||
		message.includes('Managed OAuth connection has no tokens')
	);
}

async function refreshManagedTokensFromHub(
	hub: HubConfig,
	plugin: string,
	tenantId: string,
	refreshToken: string,
) {
	try {
		return await hubApiPost({
			hub,
			path: '/oauth/refresh',
			// The SDK holds the token; Hub mints statelessly from its client_secret.
			body: { plugin, tenantId, refresh_token: refreshToken },
			parseResponse: parseOAuthRefreshResponse,
		});
	} catch (error) {
		const message = error instanceof Error ? error.message : '';
		if (isManagedConnectionMissingOnHub(message)) {
			throw new AuthMissingError(plugin, 'managed');
		}
		throw error;
	}
}

// Attaches a `_refreshAuth` helper on the keyBuilder context for 401 retries.
export async function attachManagedRefreshAuth(
	ctx: Record<string, unknown>,
	managedContext: ManagedAuthContext,
): Promise<void> {
	const accountId =
		resolvedAccounts.get(managedContext) ??
		(await managedContext.keys.getManagedAccountId?.());
	ctx._refreshAuth = async () => {
		const result = await resolveToken(managedContext, true, accountId);
		return result.accessToken;
	};
}

/** The keyBuilder context fields a managed token resolution reads from. */
export type ManagedKeyBuilderContext = {
	keys: AccountKeyManagerFor<'managed'>;
	hub?: HubConfig;
	tenantId: string;
} & Record<string, unknown>;

// Resolves a managed access token for a plugin's keyBuilder `managed` branch:
// validates hub config, mints/refreshes via the Hub, and wires up 401 retries.
// Shared so the flow and error text stay identical across plugins.
export async function resolveManagedAccessToken(
	ctx: ManagedKeyBuilderContext,
	plugin: string,
): Promise<string> {
	if (!ctx.hub) {
		throw new Error(
			`[auth-missing:${plugin}:managed]: Hub config is required for managed auth. Pass hub: { ... } to createCorsair().`,
		);
	}

	const managedContext: ManagedAuthContext = {
		keys: ctx.keys,
		hub: ctx.hub,
		plugin,
		tenantId: ctx.tenantId,
	};

	const result = await getManagedAccessToken(managedContext);
	await attachManagedRefreshAuth(ctx, managedContext);
	return result.accessToken;
}
