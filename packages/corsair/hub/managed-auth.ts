import { AuthMissingError } from '../core/auth/errors/auth-missing';
import { oauthGrant } from '../core/auth/oauth-grant';
import { OAUTH_REFRESH_TIMEOUT_MS } from '../core/auth/oauth-refresh-local';
import type { AccountKeyManagerFor } from '../core/auth/types';
import { hubApiPost } from './client/http';
import { parseOAuthRefreshResponse } from './contracts/connect-api';
import type { HubConfig } from './types';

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
const retries = new WeakMap<ManagedAuthContext, () => Promise<string>>();

function managedGrant(ctx: ManagedAuthContext) {
	return oauthGrant(ctx, 'managed', (refreshToken) =>
		refreshManagedTokensFromHub(
			ctx.hub,
			ctx.plugin,
			ctx.tenantId,
			refreshToken,
		),
	);
}

export async function getManagedAccessToken(
	ctx: ManagedAuthContext,
	options?: { forceRefresh?: boolean },
): Promise<ManagedAccessTokenResult> {
	const request = await managedGrant(ctx);
	const result = await request.resolve(options?.forceRefresh);
	if (!options?.forceRefresh) retries.set(ctx, request.retry);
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
			signal: AbortSignal.timeout(OAUTH_REFRESH_TIMEOUT_MS),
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
	ctx._refreshAuth =
		retries.get(managedContext) ?? (await managedGrant(managedContext)).retry;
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
