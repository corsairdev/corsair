import type { ZodTypeAny } from 'zod';
import type { CorsairDatabase } from '../../db/kysely/database';
import { createKyselyEntityClient } from '../../db/kysely/orm';
import type {
	CorsairPluginSchema,
	PluginEntityClient,
	PluginEntityClients,
} from '../../db/orm';
import type { HubConfig } from '../../hub';
import type { AccountSummary } from '../account-lookup';
import {
	AccountSelectionError,
	accountNames,
	answersTo,
	fanOutAccounts,
	listAccountSummaries,
	resolveIntegrationAccountIds,
} from '../account-lookup';
import { AuthMissingError } from '../auth/errors/auth-missing';
import { ReconnectRequiredError } from '../auth/errors/reconnect-required';
import type { AccountBinding } from '../auth/key-manager';
import {
	createAccountKeyManager,
	createIntegrationKeyManager,
} from '../auth/key-manager';
import { setAccountRevoke } from '../auth/revoke';
import type {
	AccountKeyManagerFor,
	IntegrationKeyManagerFor,
	PluginAuthConfig,
} from '../auth/types';
import {
	callAccount,
	callUsesDefault,
	rememberCallAccount,
} from '../call-accounts';
import type { CorsairChatsNamespace } from '../chats';
import { buildChatsNamespace } from '../chats';
import type { AuthTypes } from '../constants';
import type { BindEndpoints, EndpointTree } from '../endpoints';
import { bindEndpointsRecursively } from '../endpoints/bind';
import { bindLockedEndpoints } from '../endpoints/locked';
import type { CorsairErrorHandler } from '../errors';
import type { CorsairInternalConfig } from '../index';
import type { CorsairManageNamespace } from '../management';
import { DB_METHOD_RISK } from '../management/db';
import type { AccountNames, CorsairPermissionsNamespace } from '../permissions';
import { assertModeAllows, hasAccountModes } from '../permissions';
import type {
	CorsairKeyBuilderBase,
	CorsairManualConfig,
	CorsairPermissionsOptions,
	CorsairPlugin,
	EndpointMetaEntry,
	OAuthConfig,
	PermissionMode,
	PermissionPolicy,
} from '../plugins';
import { ensureTenantProvisioned } from '../tenant-provision';
import { managedPricingDisablesWebhooks } from '../utils/plugin-auth';
import type {
	BindWebhooks,
	CorsairWebhookTenantMatcher,
	RawWebhookRequest,
	WebhookSubscribeRequest,
	WebhookTree,
} from '../webhooks';
import { setWebhookSubscription } from '../webhooks';
import { bindWebhooksRecursively } from '../webhooks/bind';
import type { CorsairWorkflowsNamespace } from '../workflows';
import { buildWorkflowsNamespace } from '../workflows';

// ─────────────────────────────────────────────────────────────────────────────
// Entity Client Types
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Extracts typed entity clients from a plugin schema.
 * Each entity type becomes a `PluginEntityClient<DataSchema>`.
 * Entities are nested under `db` to separate them from API endpoints.
 */
export type InferPluginEntities<
	Schema extends CorsairPluginSchema<Record<string, ZodTypeAny>> | undefined,
> = Schema extends CorsairPluginSchema<infer Entities>
	? { db: PluginEntityClients<Entities> }
	: {};

// ─────────────────────────────────────────────────────────────────────────────
// Client Types
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Utility type that converts a union to an intersection type.
 */
type UnionToIntersection<U> = (U extends any ? (k: U) => void : never) extends (
	k: infer I,
) => void
	? I
	: never;

/**
 * Extracts the authType from plugin options.
 * @template Options - The plugin options type
 * @template DefaultAuthType - Optional default auth type to use when authType is optional or not present
 *
 * Priority:
 * 1. If authType is a specific single AuthType (not a union), use that
 * 2. If DefaultAuthType parameter is provided, use that as the fallback
 * 3. Otherwise use the non-nullable union from authType
 * 4. If authType is not in Options at all, fall back to DefaultAuthType
 */
export type ExtractAuthType<
	Options,
	DefaultAuthType extends AuthTypes | undefined = undefined,
> = 'authType' extends keyof Options
	? // Check if authType is a specific single auth type (narrowed, not a union)
		Options['authType'] extends AuthTypes
		? // authType is narrowed to a specific type - use it
			Options['authType']
		: // authType is optional or a union - use DefaultAuthType if provided
			DefaultAuthType extends AuthTypes
			? DefaultAuthType
			: NonNullable<Options['authType']> extends AuthTypes
				? NonNullable<Options['authType']>
				: never
	: // authType is not in Options - fall back to DefaultAuthType
		DefaultAuthType extends AuthTypes
		? DefaultAuthType
		: never;

/**
 * Extracts Options type from plugin's options property.
 */
type InferPluginOptions<P> = P extends { options?: infer O } ? O : never;

/**
 * Extracts DefaultAuthType from plugin's __defaultAuthType property.
 * Uses NonNullable<D> because the __defaultAuthType property is optional,
 * which causes TypeScript to infer D as `AuthType | undefined`.
 */
type InferDefaultAuthType<P> = P extends { __defaultAuthType?: infer D }
	? NonNullable<D> extends AuthTypes
		? NonNullable<D>
		: undefined
	: undefined;

/**
 * Extracts the AuthConfig from a plugin's authConfig property.
 */
type InferAuthConfig<P> = P extends { authConfig?: infer C }
	? C extends PluginAuthConfig
		? C
		: undefined
	: undefined;

/**
 * Infers the complete namespace for a single plugin, including API endpoints,
 * database entities, webhooks, and account-level keys.
 */
type InferPluginNamespace<P extends CorsairPlugin> = P extends CorsairPlugin<
	infer Id,
	infer Schema,
	infer Endpoints,
	infer Webhooks
>
	? {
			[K in Id]: (Endpoints extends EndpointTree
				? { api: BindEndpoints<Endpoints> }
				: {}) &
				InferPluginEntities<Schema> &
				(Webhooks extends WebhookTree
					? {
							webhooks: BindWebhooks<Webhooks>;
							/**
							 * Synchronously checks if an incoming webhook request is intended for this plugin.
							 * Only present if the plugin defines a `pluginWebhookMatcher`.
							 * Use this as a first-level filter before checking individual webhook matchers.
							 */
							pluginWebhookMatcher?: (request: RawWebhookRequest) => boolean;
							/**
							 * Extracts the external tenant lookup key for this plugin's webhook.
							 * Only present if the plugin defines `pluginTenantWebhookMatcher`.
							 */
							pluginTenantWebhookMatcher?: CorsairWebhookTenantMatcher;
						}
					: {}) & {
					accounts: { list(): Promise<AccountSummary[]> };
				} & (ExtractAuthType<
					// Account-level keys (per-tenant secrets like bot_token, api_key, access_token)
					InferPluginOptions<P>,
					InferDefaultAuthType<P>
				> extends AuthTypes
					? {
							keys: AccountKeyManagerFor<
								ExtractAuthType<InferPluginOptions<P>, InferDefaultAuthType<P>>,
								InferAuthConfig<P>
							>;
						}
					: {});
		}
	: never;

/**
 * Infers the integration-level key manager for a single plugin.
 */
type InferIntegrationKeys<P extends CorsairPlugin> = P extends CorsairPlugin<
	infer Id
>
	? ExtractAuthType<
			InferPluginOptions<P>,
			InferDefaultAuthType<P>
		> extends AuthTypes
		? {
				[K in Id]: IntegrationKeyManagerFor<
					ExtractAuthType<InferPluginOptions<P>, InferDefaultAuthType<P>>,
					InferAuthConfig<P>
				>;
			}
		: never
	: never;

/**
 * Combines all integration-level keys into a single interface.
 */
type InferAllIntegrationKeys<Plugins extends readonly CorsairPlugin[]> =
	UnionToIntersection<InferIntegrationKeys<Plugins[number]>>;

/**
 * Combines all plugin namespaces into a single client interface.
 */
type InferPluginNamespaces<Plugins extends readonly CorsairPlugin[]> =
	UnionToIntersection<InferPluginNamespace<Plugins[number]>>;

/**
 * The main Corsair client type that provides access to all plugin APIs, entities, webhooks, and keys.
 */
export type CorsairClient<Plugins extends readonly CorsairPlugin[]> =
	InferPluginNamespaces<Plugins> & {
		/**
		 * Chat interface over the Hub-hosted workflow agent, scoped to this
		 * client's tenant. Create/list chats and send messages that author or
		 * edit workflows. Requires `hub` to be configured on `createCorsair`.
		 */
		chats: CorsairChatsNamespace;
		/**
		 * Manage this tenant's workflows — list/get, run, its runs under
		 * `workflows.runs` (feed or one workflow's), pause/resume (disable/enable),
		 * archive/unarchive, rename. Requires `hub` to be configured.
		 */
		workflows: CorsairWorkflowsNamespace;
	};

/**
 * Multi-tenant wrapper that provides a `withTenant` method to scope operations to a specific tenant.
 * Also includes integration-level `keys` for managing shared secrets (OAuth2 client credentials, etc.)
 */
export type CorsairTenantWrapper<Plugins extends readonly CorsairPlugin[]> = {
	withTenant: (
		tenantId: string,
		options?: {
			accounts?: { [P in Plugins[number]['id']]?: string };
			connectLinks?: WithTenantOptions['connectLinks'];
		},
	) => CorsairClient<Plugins>;
	/**
	 * Integration-level key managers for each plugin.
	 * Used to manage secrets shared across all tenants (e.g., OAuth2 client_id, client_secret).
	 */
	keys: InferAllIntegrationKeys<Plugins>;
	/**
	 * Permission management namespace. Use this to query and transition permission records.
	 * Available at the root regardless of multi-tenancy setting.
	 */
	permissions: CorsairPermissionsNamespace;
	/**
	 * Management control plane namespace — in-process equivalent of the HTTP
	 * `managementHandler`. Lists tenants, plugins, connection status, and
	 * permission records without going through HTTP.
	 */
	manage: CorsairManageNamespace;
};

/**
 * Single-tenant client that includes both plugin APIs and integration-level keys.
 */
export type CorsairSingleTenantClient<
	Plugins extends readonly CorsairPlugin[],
> = CorsairClient<Plugins> & {
	/**
	 * Integration-level key managers for each plugin.
	 * Used to manage secrets shared across all tenants (e.g., OAuth2 client_id, client_secret).
	 */
	keys: InferAllIntegrationKeys<Plugins>;
	/**
	 * Permission management namespace. Use this to query and transition permission records.
	 * Available at the root regardless of multi-tenancy setting.
	 */
	permissions: CorsairPermissionsNamespace;
	/**
	 * Management control plane namespace — in-process equivalent of the HTTP
	 * `managementHandler`. Lists tenants, plugins, connection status, and
	 * permission records without going through HTTP.
	 */
	manage: CorsairManageNamespace;
};

// ─────────────────────────────────────────────────────────────────────────────
// Account ID Resolver
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Creates a cached account ID resolver for a specific tenant and integration.
 * A bound account's row id is pinned and re-validated on each call.
 */
function createAccountIdResolver(
	database: CorsairDatabase | undefined,
	integrationName: string,
	tenantId: string,
	ensureProvisioned?: () => Promise<void>,
	account?: { ref?: string; kek: string; binding?: AccountBinding },
): () => Promise<string> {
	let cachedAccountId: string | null = null;
	// The full identity a bound name first resolved to; a short name or label
	// can fit another login after a reconnect, so later calls check this.
	// Shared with the plugin's key manager, so whichever binds first binds both.
	const binding: AccountBinding = account?.binding ?? {};

	return async () => {
		if (!database) {
			throw new Error('Database not configured');
		}
		// A bound ref is pinned by row id, but the row can be disconnected and
		// reconnected under a new id, so confirm it still exists each call.
		if (cachedAccountId && !account?.ref) return cachedAccountId;
		if (cachedAccountId) {
			const live = await database.db
				.selectFrom('corsair_accounts')
				.select(['id', 'config', 'dek'])
				.where('id', '=', cachedAccountId)
				.where('tenant_id', '=', tenantId)
				.executeTakeFirst();
			// The row may since belong to someone else (a reconnect with
			// multi-account off), so it must still answer to the bound ref.
			if (
				live &&
				account?.ref &&
				(await answersTo(live, binding.ref ?? account.ref, account.kek))
			) {
				return cachedAccountId;
			}
			cachedAccountId = null;
		}
		if (account?.ref && !account.kek) {
			throw new Error('Selecting an account requires a kek');
		}

		// No account named: within one call, the account this call already
		// resolved (call-accounts.ts), so its key and its data match.
		if (account && !account.ref) {
			const sameCall = callAccount(database.db, tenantId, integrationName);
			if (sameCall) return sameCall;
		}
		const asked = account?.ref ? (binding.ref ?? account.ref) : undefined;
		const resolve = (ref: string | undefined) =>
			resolveIntegrationAccountIds({
				database,
				integrationName,
				tenantId,
				ensureProvisioned,
				account: account?.ref
					? { ...account, ref }
					: account && { ...account, useDefault: callUsesDefault() },
			});
		let { accountId, accountRef } = await resolve(asked);

		// An unbound scope re-resolves each call so a later second account is seen.
		if (account && !account.ref) {
			rememberCallAccount(database.db, tenantId, integrationName, accountId);
			return accountId;
		}
		// The key manager may have bound first while this lookup was in flight:
		// follow its binding rather than keep a different account.
		if (account?.ref && binding.ref && binding.ref !== asked) {
			({ accountId, accountRef } = await resolve(binding.ref));
		}
		if (account?.ref && !binding.ref) binding.ref = accountRef ?? account.ref;
		cachedAccountId = accountId;
		return cachedAccountId;
	};
}

/**
 * Creates an entity client for a specific plugin and entity type with database operations.
 * The client lazily resolves the account ID when operations are performed.
 * @param database - The database adapter instance
 * @param getAccountId - Function to get the account ID
 * @param entityTypeName - The name of the entity type
 * @param version - The schema version for data validation
 * @param dataSchema - The Zod schema for data validation
 * @returns An entity client with CRUD operations
 */
type EntityClient = PluginEntityClient<ZodTypeAny>;

// These reach the database without passing through the binding layer, so the
// mode is checked here.
function guardEntityClients(
	pluginId: string,
	clients: Record<string, EntityClient>,
	// Bound to one account: judge by its own mode rather than the strictest.
	names?: () => Promise<AccountNames>,
): Record<string, EntityClient> {
	const guarded: Record<string, EntityClient> = {};
	for (const [entityType, client] of Object.entries(clients)) {
		guarded[entityType] = new Proxy(client, {
			get(target, method) {
				// Two casts a Proxy cannot avoid: `get` is handed `string | symbol`,
				// and wrapping a method generically means describing it as callable.
				// Both are checked below before anything is invoked.
				const value = target[method as keyof EntityClient];
				if (typeof method !== 'string' || typeof value !== 'function') {
					return value;
				}
				// hasOwn, not a plain lookup: inherited keys would read as methods.
				const risk = Object.hasOwn(DB_METHOD_RISK, method)
					? DB_METHOD_RISK[method]
					: undefined;
				if (!risk) return value;
				const call = value as (
					...args: Parameters<typeof value>
				) => ReturnType<typeof value>;
				// async: these methods reject, so a sync throw would slip past a
				// caller that only attached a .catch().
				return async (...args: Parameters<typeof call>) => {
					assertModeAllows(
						`${pluginId}.db.${entityType}.${method}`,
						risk,
						pluginId,
						names && hasAccountModes(pluginId)
							? await names()
									.then((n) => (n.ref ? n : undefined))
									.catch((err) => {
										if (err instanceof AccountSelectionError) throw err;
										return undefined;
									})
							: undefined,
					);
					return call.apply(target, args);
				};
			},
		});
	}
	return guarded;
}

function createDatabaseFreeEntityClient(
	entityTypeName: string,
	version: string,
	checkAccountId?: string,
): PluginEntityClient<ZodTypeAny> {
	return {
		findByEntityId: async () => null,
		existsByEntityId: async () => false,
		findIdByEntityId: async () => null,
		findById: async () => null,
		findManyByEntityIds: async () => [],
		list: async () => [],
		search: async () => [],
		upsertByEntityId: async (entityId, data) => {
			if (!checkAccountId) throw new Error('Database not configured');
			// Some reads cache each result. A credential check can acknowledge
			// the upsert without keeping any of the provider's data.
			const now = new Date();
			return {
				id: entityId,
				account_id: checkAccountId,
				entity_id: entityId,
				entity_type: entityTypeName,
				version,
				data,
				created_at: now,
				updated_at: now,
			};
		},
		deleteById: async () => false,
		deleteByEntityId: async () => false,
		count: async () => 0,
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// Client Builder Options
// ─────────────────────────────────────────────────────────────────────────────

export type BuildCorsairClientOptions = {
	database: CorsairDatabase | undefined;
	tenantId: string | undefined;
	kek: string | undefined;
	/** Only the isolated, database-free client for a submitted key uses this. */
	credentialCheck?: {
		plugin: CorsairPlugin;
		keys: AccountKeyManagerFor<'api_key'> | AccountKeyManagerFor<'bot_token'>;
	};
	rootErrorHandlers?: CorsairErrorHandler;
	/** Global permissions config from createCorsair({ permissions: ... }). */
	permissionsOptions?: CorsairPermissionsOptions;
	/** Manual config from createCorsair({ manual: ... }). Forwarded to endpoint binding. */
	manualConfig?: CorsairManualConfig;
	/** Hub config from createCorsair({ hub: ... }). Forwarded to keyBuilder context. */
	hubConfig?: HubConfig;
	/** Internal config for lazy tenant provisioning on first use. */
	internalConfig?: CorsairInternalConfig;
	/** Per-plugin account refs from withTenant. Present (even empty) = strict account selection. */
	accounts?: WithTenantOptions['accounts'];
	/** From withTenant; false stops auth failures minting connect links. */
	connectLinks?: WithTenantOptions['connectLinks'];
};

/** Options of `withTenant`. */
export type WithTenantOptions = {
	/** Per-plugin account refs. */
	accounts?: Record<string, string | undefined>;
	/**
	 * Whether a call that finds its app unconnected mints a connect link for the
	 * person (default true). Pass false for callers that can't show one, such as
	 * background jobs: the call still fails with AuthMissingError, without a
	 * link, and Hub's hourly link allowance isn't spent. Local clients only: a
	 * cloud client refuses false, since the cloud instance decides from the
	 * caller's role.
	 */
	connectLinks?: boolean;
};

// ─────────────────────────────────────────────────────────────────────────────
// Client Builder
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Builds a Corsair client instance with all plugin APIs, entities, webhooks, and account-level keys bound.
 * @param plugins - Array of plugin definitions to include in the client
 * @param options - Client build options including database, tenantId, and kek
 * @returns A fully configured Corsair client with account-level keys
 */
export function buildCorsairClient<
	const Plugins extends readonly CorsairPlugin[],
>(
	plugins: Plugins,
	options: BuildCorsairClientOptions,
): CorsairClient<Plugins> {
	const {
		database,
		tenantId,
		kek,
		rootErrorHandlers,
		permissionsOptions,
		manualConfig,
		hubConfig,
		internalConfig,
		accounts,
		connectLinks,
	} = options;

	// Canonical tenant scope for this client. Single-tenant clients pass no
	// tenantId → 'default', which is Hub's own single-tenant convention. Used
	// identically for provisioning, plugin operations, and the chats API so a
	// client's scope is the same everywhere.
	const effectiveTenantId = tenantId ?? 'default';

	const ensureProvisioned =
		internalConfig && database
			? () => ensureTenantProvisioned(internalConfig, effectiveTenantId)
			: undefined;

	for (const id of Object.keys(accounts ?? {})) {
		if (!plugins.some((p) => p.id === id)) {
			throw new Error(`withTenant: no plugin "${id}"`);
		}
	}

	// Off: one account per plugin, so an unbound plugin just uses the oldest.
	const multiAccount = internalConfig?.multiAccount === true;
	const accountScope = (pluginId: string) =>
		accounts && (multiAccount || accounts[pluginId])
			? { ref: accounts[pluginId] }
			: undefined;

	const apiUnsafe: Record<string, Record<string, unknown>> = {};
	const pluginEntitiesUnsafe: Record<string, Record<string, unknown>> = {};

	for (const plugin of plugins) {
		apiUnsafe[plugin.id] = {};
		pluginEntitiesUnsafe[plugin.id] = {};
	}

	for (const plugin of plugins) {
		const schema = plugin.schema;
		const checkKeys =
			!database && options.credentialCheck?.plugin === plugin
				? options.credentialCheck.keys
				: undefined;
		// Each check has a fresh tenant UUID and no stored account.
		const checkAccountId = checkKeys ? effectiveTenantId : undefined;

		// One binding per plugin of this client: the key manager and the entity
		// resolver both stay on whatever identity the bound name first resolved to.
		const binding: AccountBinding = {};
		// Create a shared account ID resolver for this plugin
		const getAccountId = createAccountIdResolver(
			database,
			plugin.id,
			effectiveTenantId,
			ensureProvisioned,
			accountScope(plugin.id) && {
				ref: accounts?.[plugin.id],
				kek: kek ?? '',
				binding,
			},
		);

		// api.db reads span every account of an unbound plugin; ctx.db stays strict.
		const fanOut =
			multiAccount && database && kek && accounts && !accounts[plugin.id]
				? () =>
						fanOutAccounts({
							db: database.db,
							kek,
							integrationName: plugin.id,
							tenantId: effectiveTenantId,
						})
				: undefined;

		apiUnsafe[plugin.id]!.accounts = {
			list: async () =>
				database
					? listAccountSummaries({
							db: database.db,
							kek: kek ?? '',
							integrationName: plugin.id,
							tenantId: effectiveTenantId,
						})
					: [],
		};

		// Create typed entity clients from plugin schema, nested under `db`
		if (schema?.entities) {
			const apiClients: Record<string, EntityClient> = {};
			const dbClients: Record<string, EntityClient> = {};
			const atRest = internalConfig?.encryptDataAtRest
				? {
						encryptDataAtRest: true as const,
						kek: kek ?? '',
						search: { ...internalConfig.encryptedSearch, plugin: plugin.id },
					}
				: undefined;
			for (const [entityTypeName, dataSchema] of Object.entries(
				schema.entities,
			)) {
				const entityClient = database
					? createKyselyEntityClient(
							database.db,
							getAccountId,
							entityTypeName,
							schema.version,
							dataSchema,
							atRest,
						)
					: createDatabaseFreeEntityClient(
							entityTypeName,
							schema.version,
							checkAccountId,
						);
				dbClients[entityTypeName] = entityClient;
				apiClients[entityTypeName] =
					database && fanOut
						? createKyselyEntityClient(
								database.db,
								getAccountId,
								entityTypeName,
								schema.version,
								dataSchema,
								atRest,
								fanOut,
							)
						: entityClient;
			}
			// ctx.db stays raw: an endpoint body runs once the guard has cleared
			// it, and re-checking its writes would ask for a second approval.
			pluginEntitiesUnsafe[plugin.id]!.db = dbClients;
			apiUnsafe[plugin.id]!.db = guardEntityClients(
				plugin.id,
				apiClients,
				database && accounts?.[plugin.id]
					? async () => accountNames(database.db, await getAccountId(), kek)
					: undefined,
			);
		}

		// Create account-level key manager BEFORE binding endpoints so keyBuilder can access it
		const pluginOptions = plugin.options as
			| { authType?: AuthTypes }
			| undefined;
		const authConfig = plugin.authConfig as PluginAuthConfig | undefined;
		let accountKeyManager = checkKeys;
		if (database && kek && pluginOptions?.authType) {
			// Extract extra account fields from plugin authConfig
			const extraAccountFields =
				authConfig?.[pluginOptions.authType]?.account ?? [];

			accountKeyManager = createAccountKeyManager({
				authType: pluginOptions.authType,
				integrationName: plugin.id,
				tenantId: effectiveTenantId,
				kek,
				database,
				extraAccountFields,
				ensureProvisioned,
				account: accountScope(plugin.id) && {
					...accountScope(plugin.id),
					binding,
				},
			});
			apiUnsafe[plugin.id]!.keys = accountKeyManager;
		}

		// Build plugin context with entity clients under `db`, account ID resolver, and keys manager
		const ctxForPlugin: Record<string, unknown> = {
			database,
			db: pluginEntitiesUnsafe[plugin.id]?.db ?? {},
			$getAccountId: checkAccountId ? async () => checkAccountId : getAccountId,
			...(plugin.options ? { options: plugin.options } : {}),
			// Include keys manager and authType in context so keyBuilder can access and narrow types
			...(accountKeyManager
				? { keys: accountKeyManager, authType: pluginOptions?.authType }
				: {}),
			// Include tenantId in context for keyBuilder and webhook hooks
			tenantId: effectiveTenantId,
			// A scoped call can still have tenantId 'default'. Only expose the
			// selection signal, since the ref itself may be an email address.
			hasExplicitAccount: Boolean(accountScope(plugin.id)?.ref),
			...(internalConfig?.encryptDataAtRest
				? { encryptDataAtRest: true, kek }
				: {}),
			...(hubConfig ? { hub: hubConfig } : {}),
		};

		const endpoints = plugin.endpoints ?? {};
		const hooks = plugin.hooks;

		// Combine plugin and root error handlers, plugin handlers first for
		// priority. Spreading root first would put root-only keys ahead of the
		// plugin's own, so a root handler would win over the plugin's match.
		const allErrorHandlers = {
			...plugin.errorHandlers,
			...Object.fromEntries(
				Object.entries(rootErrorHandlers ?? {}).filter(
					([name]) => !(name in (plugin.errorHandlers ?? {})),
				),
			),
		};

		// Create bound endpoints under `api` (supports nested structures)
		const boundTree: Record<string, unknown> = {};

		// Extract permission config from plugin options.
		// options is Record<string, unknown> — permissions is not in the base CorsairPlugin type
		// because it's plugin-specific (typed via PluginPermissionsConfig<T> in each plugin).
		const pluginPermsConfig = (
			plugin.options as Record<string, unknown> | undefined
		)?.permissions as
			| {
					mode: PermissionMode;
					overrides?: Record<string, PermissionPolicy>;
					accounts?: Record<string, PermissionMode>;
			  }
			| undefined;

		bindEndpointsRecursively({
			endpoints,
			hooks,
			ctx: ctxForPlugin,
			tree: boundTree,
			pluginId: plugin.id,
			errorHandlers: allErrorHandlers,
			currentPath: [],
			keyBuilder: plugin.keyBuilder as CorsairKeyBuilderBase | undefined,
			permissionsConfig: pluginPermsConfig,
			endpointMeta: plugin.endpointMeta as
				| Record<string, EndpointMetaEntry>
				| undefined,
			database,
			permissionsOptions,
			tenantId,
			manualConfig: manualConfig
				? {
						...manualConfig,
						oauthConfig: (plugin as { oauthConfig?: OAuthConfig }).oauthConfig,
						kek,
						tenantId: effectiveTenantId,
					}
				: undefined,
			hubConfig,
			plugin,
			kek,
			allPlugins: plugins,
			multiTenancy: internalConfig?.multiTenancy,
			encryptDataAtRest: internalConfig?.encryptDataAtRest === true,
			connectLinks,
		});
		bindLockedEndpoints(boundTree, plugin.id, plugin.lockedEndpoints);

		// Own names, not keys: a locked operation is on the tree but not enumerable.
		if (Object.getOwnPropertyNames(boundTree).length > 0) {
			apiUnsafe[plugin.id]!.api = boundTree;
		}

		ctxForPlugin.endpoints = boundTree;

		// Create bound webhooks under `webhooks` (supports nested structures)
		const webhooks = (plugin.webhooks ?? {}) satisfies Record<string, unknown>;
		const webhookHooks = plugin.webhookHooks satisfies
			| Record<string, unknown>
			| undefined;

		if (
			Object.keys(webhooks).length > 0 &&
			!managedPricingDisablesWebhooks(pluginOptions?.authType)
		) {
			const boundWebhooks: Record<string, unknown> = {};
			bindWebhooksRecursively({
				webhooks,
				hooks: webhookHooks,
				ctx: ctxForPlugin,
				webhooksTree: boundWebhooks,
				keyBuilder: plugin.keyBuilder as CorsairKeyBuilderBase | undefined,
			});
			apiUnsafe[plugin.id]!.webhooks = boundWebhooks;

			// Only expose pluginWebhookMatcher if the plugin has a pluginWebhookMatcher defined
			// This is the first-level check to see if the webhook is for this plugin
			if (plugin.pluginWebhookMatcher) {
				apiUnsafe[plugin.id]!.pluginWebhookMatcher =
					plugin.pluginWebhookMatcher;
			}
			if (plugin.pluginTenantWebhookMatcher) {
				apiUnsafe[plugin.id]!.pluginTenantWebhookMatcher =
					plugin.pluginTenantWebhookMatcher;
			}
		}

		const contract = plugin.webhookContract;
		if (contract?.subscribe || contract?.unsubscribe) {
			const keyBuilder = plugin.keyBuilder as CorsairKeyBuilderBase | undefined;
			// The keyBuilder adds `_refreshAuth` to the ctx it gets, so the contract must get that same ctx.
			const withKey = async () => {
				const ctx = { ...ctxForPlugin };
				const key = keyBuilder ? await keyBuilder(ctx, 'endpoint') : undefined;
				return { ...ctx, key };
			};
			setWebhookSubscription(apiUnsafe[plugin.id]!, {
				subscribe: contract.subscribe
					? async (request: WebhookSubscribeRequest) =>
							contract.subscribe!(await withKey(), request)
					: undefined,
				unsubscribe: contract.unsubscribe
					? async (subscription: { vendorId: string; resource: string }) =>
							contract.unsubscribe!(await withKey(), subscription)
					: undefined,
			});
		}

		// Disconnect's provider sign-out: the key is built as for an endpoint
		// call on this client, so it is held to the client's account and a
		// managed or OAuth token is refreshed first.
		const revokeAccount = plugin.revokeAccount;
		if (revokeAccount) {
			const keyBuilder = plugin.keyBuilder as CorsairKeyBuilderBase | undefined;
			setAccountRevoke(apiUnsafe[plugin.id]!, async (signal) => {
				let key: string | undefined;
				try {
					key = keyBuilder
						? await keyBuilder(ctxForPlugin, 'endpoint')
						: undefined;
				} catch (error) {
					// No credentials, or the provider already refused the refresh
					// token: there is no grant left to end.
					if (
						error instanceof AuthMissingError ||
						error instanceof ReconnectRequiredError
					) {
						return 'noToken';
					}
					throw error;
				}
				// Cut off while the key was built: the disconnect has moved on.
				signal.throwIfAborted();
				return revokeAccount(
					{
						key,
						tenantId: effectiveTenantId,
						...(plugin.options ? { options: plugin.options } : {}),
						...(hubConfig ? { hub: hubConfig } : {}),
					},
					{ signal },
				);
			});
		}
	}

	// Tenant-scoped chat interface to the Hub workflow agent. Attached to every
	// client (single- and multi-tenant); throws on use if `hub` isn't configured.
	(apiUnsafe as Record<string, unknown>).chats = buildChatsNamespace(
		hubConfig,
		effectiveTenantId,
	);
	(apiUnsafe as Record<string, unknown>).workflows = buildWorkflowsNamespace(
		hubConfig,
		effectiveTenantId,
	);
	return apiUnsafe as CorsairClient<Plugins>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Integration Keys Builder
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Builds integration-level key managers for all plugins.
 * These manage secrets shared across all tenants (OAuth2 client credentials, etc.)
 * @param plugins - Array of plugin definitions
 * @param database - Database adapter for storage
 * @param kek - Key Encryption Key for envelope encryption
 * @returns An object with key managers for each plugin
 */
export function buildIntegrationKeys<
	const Plugins extends readonly CorsairPlugin[],
>(
	plugins: Plugins,
	database: CorsairDatabase,
	kek: string,
): InferAllIntegrationKeys<Plugins> {
	const keysUnsafe: Record<string, unknown> = {};

	for (const plugin of plugins) {
		const pluginOptions = plugin.options as
			| { authType?: AuthTypes }
			| undefined;
		const authConfig = plugin.authConfig as PluginAuthConfig | undefined;
		if (pluginOptions?.authType) {
			// Extract extra integration fields from plugin authConfig
			const extraIntegrationFields =
				authConfig?.[pluginOptions.authType]?.integration ?? [];

			const integrationKeyManager = createIntegrationKeyManager({
				authType: pluginOptions.authType,
				integrationName: plugin.id,
				kek,
				database,
				extraIntegrationFields,
			});
			keysUnsafe[plugin.id] = integrationKeyManager;
		}
	}

	return keysUnsafe as InferAllIntegrationKeys<Plugins>;
}
