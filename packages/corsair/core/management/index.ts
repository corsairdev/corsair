import type { CorsairInternalConfig } from '..';
import { CORSAIR_INTERNAL } from '..';
import {
	completeOAuthCallback,
	createConnectLink,
	createTenant,
	disconnectConnection,
	getConnectionStatus,
	getPlugin,
	getTenant,
	listPlugins,
	listTenants,
	lookupPermission,
	ok,
	resolveConnect,
	updateAccount,
} from './operations';
import type {
	ConnectionStatus,
	ConnectLink,
	CreateConnectLinkInput,
	CreateTenantInput,
	DisconnectInput,
	DisconnectResult,
	ManagementOk,
	OAuthCallbackInput,
	OAuthCallbackResult,
	PermissionLookupInput,
	PermissionRecord,
	PluginInfo,
	ResolvedConnectLink,
	Tenant,
	UpdateAccountInput,
	UpdateAccountResult,
} from './types';

// ─────────────────────────────────────────────────────────────────────────────
// `corsair.manage` namespace — in-process equivalent of the HTTP handler.
// Same logic, no HTTP. Useful for tests and for callers who don't want to
// hop through fetch.
// ─────────────────────────────────────────────────────────────────────────────

export type CorsairManageNamespace = {
	ok: () => ManagementOk;
	tenants: {
		list: () => Promise<Tenant[]>;
		create: (input: CreateTenantInput) => Promise<Tenant>;
		get: (id: string) => Promise<Tenant>;
	};
	plugins: {
		list: () => Promise<PluginInfo[]>;
		get: (id: string) => Promise<PluginInfo>;
	};
	connectionStatus: {
		get: (query?: { tenantId?: string }) => Promise<ConnectionStatus>;
	};
	permissions: {
		get: (input: PermissionLookupInput) => Promise<PermissionRecord>;
	};
	connect: {
		createLink: (input: CreateConnectLinkInput) => Promise<ConnectLink>;
		resolve: (state: string) => Promise<ResolvedConnectLink>;
		oauthCallback: (input: OAuthCallbackInput) => Promise<OAuthCallbackResult>;
	};
	/** Remove a tenant's stored connection (credentials) for a plugin. */
	disconnect: (input: DisconnectInput) => Promise<DisconnectResult>;
	accounts: {
		/** Name an account, note it for agents, or make it the default. */
		update: (input: UpdateAccountInput) => Promise<UpdateAccountResult>;
	};
};

export function buildManagementNamespace(
	internal: CorsairInternalConfig,
): CorsairManageNamespace {
	// Underlying oauth utilities read the internal config via the CORSAIR_INTERNAL
	// symbol on the corsair instance. A symbol-bearing shim is enough — the
	// utilities only look at that one key.
	const corsairShim: unknown = { [CORSAIR_INTERNAL]: internal };

	return {
		ok,
		tenants: {
			list: () => listTenants(internal),
			create: (input) => createTenant(internal, input),
			get: (id) => getTenant(internal, id),
		},
		plugins: {
			list: () => listPlugins(internal),
			get: (id) => getPlugin(internal, id),
		},
		connectionStatus: {
			get: (q) => getConnectionStatus(internal, q?.tenantId),
		},
		permissions: {
			get: (input) => lookupPermission(internal, input),
		},
		connect: {
			createLink: (input) => createConnectLink(corsairShim, internal, input),
			resolve: (state) => resolveConnect(corsairShim, internal, state),
			oauthCallback: (input) =>
				completeOAuthCallback(corsairShim, internal, input),
		},
		disconnect: (input) => disconnectConnection(internal, input),
		accounts: { update: (input) => updateAccount(internal, input) },
	};
}

export type {
	ExpressHandler,
	FastifyHandler,
	HonoHandler,
	NodeHandler,
	NodeLikeRequest,
	NodeLikeResponse,
} from './adapters';
export {
	registerCorsairRawBodyParser,
	toAstroHandler,
	toExpressHandler,
	toFastifyHandler,
	toHonoHandler,
	toNextJsHandler,
	toNodeHandler,
	toNuxtHandler,
	toRemixHandler,
	toSvelteKitHandler,
	toTanStackHandler,
	toWebHandler,
} from './adapters';
export {
	DEFAULT_BODY_STALL_TIMEOUT_MS,
	DEFAULT_MAX_BODY_BYTES,
	resolveBodyStallTimeoutMs,
	resolveMaxBodyBytes,
} from './body-limit';
export type { ManagementHandlerOptions } from './handler';
export { managementHandler } from './handler';
export type {
	ConnectionStatus,
	ConnectLink,
	CreateConnectLinkInput,
	CreateTenantInput,
	ManagementOk,
	OAuthCallbackInput,
	OAuthCallbackResult,
	PermissionLookupInput,
	PermissionRecord,
	PluginConnectionState,
	PluginInfo,
	ResolvedConnectLink,
	Tenant,
} from './types';
