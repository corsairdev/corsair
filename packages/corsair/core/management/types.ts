import type { CorsairPermission } from '../../db';
import type { RevokeOutcome } from '../auth/revoke';
import type { AuthTypes } from '../constants';

// ─────────────────────────────────────────────────────────────────────────────
// Response shapes for the management control plane
// ─────────────────────────────────────────────────────────────────────────────

export type Tenant = {
	id: string;
	accounts: Array<{
		integrationName: string;
		accountId: string;
		ref?: string;
		label?: string;
		name?: string;
		note?: string;
		isDefault?: boolean;
		hasCredentials: boolean;
	}>;
	connectedPlugins: string[];
};

export type CreateTenantInput = {
	id: string;
};

export type PluginInfo = {
	id: string;
	authType: AuthTypes | null;
	configured: boolean;
	missingFields: string[];
	oauth: {
		providerName: string;
		scopes: string[];
		requiresRegisteredRedirect: boolean;
	} | null;
};

/**
 * Where a single plugin stands for a tenant:
 * - `connected` — a usable credential is stored; calls go through.
 * - `missing_credentials` — the plugin is configured but the tenant hasn't
 *   authorized it (or the stored credential can no longer be used).
 * - `not_connected` — the plugin isn't set up for this tenant at all.
 */
export type PluginConnectionState =
	| 'connected'
	| 'missing_credentials'
	| 'not_connected';

/** Per-plugin connection state for a tenant, keyed by plugin id, e.g.
 * `{ linear: 'connected', slack: 'not_connected' }`. */
export type ConnectionStatus = Record<string, PluginConnectionState>;

/** A live connect-request — the client reads this on-demand to drive the dialog. */
export type ConnectRequest = {
	plugin: string;
	connectUrl: string;
	requestedAt: string;
	/** The tenant the server resolved this request under, so the client can scope. */
	tenantId: string;
};

export type ManagementOk = { ok: true };

export type PermissionRecord = CorsairPermission & {
	/** Resolved review URL for pending/approved records. Null when not actionable or not configured. */
	approvalUrl: string | null;
};

export type PermissionLookupInput = { id: string } | { token: string };

// ── connect / OAuth ────────────────────────────────────────────────────────

export type CreateConnectLinkInput = {
	/** Required in manual mode. Optional in hub mode (omit to connect all plugins). */
	plugin?: string;
	tenantId?: string;
	/** Hub mode only — BYO uses your OAuth app; managed uses Corsair's. */
	oauthMode?: 'byo' | 'managed';
	/** Hub mode only — override the provider display name. */
	providerName?: string;
};

export type ConnectLink = {
	connectUrl: string;
	expiresAt?: string;
	/** The tenant the link connects, so the client scopes the flow to it. */
	tenantId: string;
};

export type ResolvedConnectLink = {
	plugin: string;
	tenantId: string;
	providerName: string;
	oauthUrl: string;
	state: string;
};

export type OAuthCallbackInput = {
	code: string;
	state: string;
	// Extra provider query params from the callback URL (e.g. GitHub's
	// installation_id) that aren't in the token body. Needed for correct webhook
	// tenant routing in manual/BYO mode, where no Hub records the link server-side.
	callbackParams?: Record<string, string>;
};

export type OAuthCallbackResult = {
	plugin: string;
	tenantId: string;
};

export type DisconnectInput = {
	/** Plugin whose connection to remove for the tenant. */
	plugin: string;
	tenantId?: string;
	/** Remove only this account (row id, provider id or label); omit for all. */
	account?: string;
	/**
	 * Also end the grant at the provider, where the plugin has a revocation
	 * endpoint (`oauthConfig.revokeUrl`, or one core knows, as Google's). Skipped
	 * while another account in the tenant is, or could be, the same login. Only
	 * the tenant is checked: a caller whose tenants or deployments can share a
	 * login checks those first. A plugin with a `revokeAccount` hook (HighLevel's
	 * app uninstall) runs that instead, before each account is deleted, and
	 * decides itself whether another account needs the grant. Best effort: the
	 * result counts how it went.
	 */
	revoke?: boolean;
};

export type UpdateAccountInput = {
	plugin: string;
	tenantId?: string;
	/** Which account: row id, provider id, label, name or short name. */
	account: string;
	/** A name `{ as }` picks it by ("work"); null or "" clears it. Up to 60 characters. */
	name?: string | null;
	/** What agents should know when choosing it; null or "" clears it. Up to 280 characters. */
	note?: string | null;
	/** true: calls naming no account go here (the others stop being default). false: no longer. */
	default?: boolean;
};

export type UpdateAccountResult = {
	ok: true;
	account: {
		id: string;
		ref?: string;
		label?: string;
		name?: string;
		note?: string;
		isDefault?: boolean;
	};
};

export type DisconnectResult = {
	ok: true;
	/** `true` if a stored connection was removed; `false` if there was none. */
	disconnected: boolean;
	/**
	 * With `revoke: true` on a plugin that can revoke: per removed account,
	 * whether the provider ended the grant (`revoked`), it was left because
	 * another account here is signed in as the same login (`shared`), the
	 * provider refused or didn't answer (`failed`), or no token was stored (`noToken`).
	 */
	revoke?: RevokeOutcome;
};
