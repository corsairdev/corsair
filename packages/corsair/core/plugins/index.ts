import type { ZodTypeAny } from 'zod';
import type {
	CorsairDatabaseInput,
	CorsairDbTables,
} from '../../db/kysely/database';
import type { EncryptedSearchOptions } from '../../db/kysely/orm';
import type { CorsairPluginSchema } from '../../db/orm';
import type { HubConfig, HubConfigInput } from '../../hub';
import type { AccountKeyManagerFor, PluginAuthConfig } from '../auth/types';
import type { ExtractAuthType, InferPluginEntities } from '../client';
import type { AllProviders, AuthTypes } from '../constants';
import type {
	BindEndpoints,
	BoundEndpointTree,
	CorsairContext,
	CorsairEndpoint,
	EndpointPathsOf,
	EndpointTree,
} from '../endpoints';
import type { LockedEndpoints } from '../endpoints/locked';
import type { CorsairErrorHandler } from '../errors';
import type { ProviderApprovalAnswer } from '../permissions/errors/provider-approval';
import type {
	CorsairOAuthWebhookTenantLinkResolver,
	CorsairWebhook,
	CorsairWebhookHandler,
	CorsairWebhookMatcher,
	CorsairWebhookTenantMatcher,
	PluginWebhookContract,
	WebhookPathsOf,
	WebhookRequest,
	WebhookResponse,
	WebhookTenantMatch,
	WebhookTree,
} from '../webhooks';
import type { RemoteToolCoverage } from './coverage';

// ─────────────────────────────────────────────────────────────────────────────
// Permission System Types
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Risk level classification for plugin endpoints.
 * The permission mode maps each risk level to a policy (allow / deny / require_approval).
 */
export type EndpointRiskLevel = 'read' | 'write' | 'destructive';

/**
 * Permission mode controlling what the AI agent is allowed to do by default.
 *
 * | mode     | read  | write            | destructive         |
 * |----------|-------|------------------|---------------------|
 * | open     | allow | allow            | allow               |
 * | cautious | allow | allow            | require_approval    |
 * | strict   | allow | require_approval | deny                |
 * | readonly | allow | deny             | deny                |
 */
export type PermissionMode = 'open' | 'cautious' | 'strict' | 'readonly';

/**
 * The resolved policy for a specific endpoint after combining mode + overrides.
 * - `allow`            → executes immediately
 * - `deny`             → returns a denied response, does not call the API
 * - `require_approval` → stores a pending approval, returns a review URL to the agent
 */
export type PermissionPolicy = 'allow' | 'deny' | 'require_approval';

/**
 * Declared on an operation that starts work the provider finishes later (a
 * prediction, a render, a transcription), so an agent or a routine can follow
 * it to its end: read it back with `status.op` until `status.statusPath` reads
 * one of `done` or `failed`. Every path and status value is the provider's own,
 * as the plugin's output schema states it.
 */
export type EndpointJob = {
	/** Dot path in this operation's result to the provider's job id, e.g. `id`. */
	idPath: string;
	status: {
		/** The operation in this plugin that reads the job back, e.g. `predictions.get`. */
		op: string;
		/** That operation's argument that takes the job id, e.g. `predictionId`. */
		idArg: string;
		/** Dot path in its result to where the job stands, e.g. `status`. */
		statusPath: string;
		/** Values that mean the job finished. */
		done: readonly string[];
		/** Values that mean it ended without finishing (failed, cancelled, timed out). */
		failed: readonly string[];
	};
	/** The operation in this plugin that stops the job, when the provider has one. */
	cancel?: { op: string; idArg: string };
};

/**
 * Metadata for a single endpoint entry. Drives permission decisions and MCP tool descriptions.
 * Plugin authors populate this on the `endpointMeta` field of their plugin definition.
 */
export type EndpointMetaEntry = {
	/** Risk classification — determines the default policy given the active permission mode. */
	riskLevel: EndpointRiskLevel;
	/**
	 * If true, this action cannot be undone. Shown prominently on the approval review page
	 * and in the MCP tool description so the agent can warn users proactively.
	 */
	irreversible?: boolean;
	/**
	 * Human-readable description of what this endpoint does.
	 * Included in the MCP tool description surfaced to the AI agent.
	 */
	description?: string;
	/** Set when the operation starts a long job; see {@link EndpointJob}. */
	job?: EndpointJob;
};

/**
 * A partial map from dot-notation endpoint paths to their metadata entries.
 * Keys are strongly typed as exact string literals derived from the plugin's endpoint tree —
 * using an invalid path (e.g. a typo) is a compile-time error.
 *
 * @template T - The plugin's endpoint tree (e.g. `typeof githubEndpointsNested`)
 */
export type PluginEndpointMeta<T extends EndpointTree> = Partial<
	Record<EndpointPathsOf<T>, EndpointMetaEntry>
>;

/**
 * A **required** map from dot-notation endpoint paths to their metadata entries.
 * Every endpoint in the tree must have a corresponding entry — omitting any path
 * is a compile-time error. Use this for `satisfies` annotations on `endpointMeta`
 * objects where exhaustiveness is enforced.
 *
 * @template T - The plugin's endpoint tree (e.g. `typeof githubEndpointsNested`)
 */
export type RequiredPluginEndpointMeta<T extends EndpointTree> = Record<
	EndpointPathsOf<T>,
	EndpointMetaEntry
>;

/**
 * A **required** map from dot-notation endpoint paths to their `{ input, output }` schema
 * pairs. Every endpoint in the tree must have a corresponding entry — omitting any path
 * is a compile-time error. Use this for `satisfies` annotations on `endpointSchemas`
 * objects where exhaustiveness is enforced.
 *
 * @template T - The plugin's endpoint tree (e.g. `typeof githubEndpointsNested`)
 */
export type RequiredPluginEndpointSchemas<T extends EndpointTree> = Record<
	EndpointPathsOf<T>,
	{ input?: ZodTypeAny; output?: ZodTypeAny }
>;

/**
 * A **required** map from dot-notation webhook paths to their `{ description, payload, response }`
 * schema entries. Every webhook in the tree must have a corresponding entry — omitting any path
 * is a compile-time error. Use this for `satisfies` annotations on `webhookSchemas` objects
 * where exhaustiveness is enforced.
 *
 * @template T - The plugin's webhook tree (e.g. `typeof slackWebhooksNested`)
 */
export type RequiredPluginWebhookSchemas<T extends WebhookTree> = Record<
	WebhookPathsOf<T>,
	{ description?: string; payload?: ZodTypeAny; response?: ZodTypeAny }
>;

/**
 * Permission configuration for a plugin, passed as `permissions` in the plugin options.
 * Controls what the AI agent is allowed to do.
 *
 * The `overrides` object uses dot-notation keys derived from the plugin's endpoint tree at
 * the TypeScript level — only valid paths autocomplete and compile. Passing a nonexistent
 * endpoint path is a type error.
 *
 * @template T - The plugin's endpoint tree (enables path autocomplete and type safety)
 *
 * @example
 * ```ts
 * github({
 *   permissions: {
 *     mode: 'cautious',
 *     overrides: {
 *       'repositories.delete': 'deny',          // never allowed
 *       'releases.create': 'require_approval',  // escalate beyond mode default
 *     },
 *   },
 * })
 * ```
 */
export type PluginPermissionsConfig<T extends EndpointTree = EndpointTree> = {
	/** The default permission mode for all endpoints in this plugin. */
	mode: PermissionMode;
	/**
	 * Per-endpoint policy overrides.
	 * Keys are strongly-typed dot-notation paths through this plugin's endpoint tree.
	 * Only valid paths for this specific plugin compile — typos are type errors.
	 */
	overrides?: Partial<Record<EndpointPathsOf<T>, PermissionPolicy>>;
	/**
	 * A mode per account, keyed by its id or ref (e.g. its email). It
	 * stands in for `mode` on that account's calls; the caller's mode still
	 * tightens either.
	 */
	accounts?: Record<string, PermissionMode>;
};

// ─────────────────────────────────────────────────────────────────────────────
// Hook Types for Endpoints
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Extracts the context type from an endpoint function.
 */
type EndpointContext<E> = E extends CorsairEndpoint<infer Ctx, any, any>
	? Ctx
	: never;

/**
 * Extracts the arguments type from an endpoint function.
 */
type EndpointArgs<E> = E extends CorsairEndpoint<any, infer Args, any>
	? Args
	: never;

/**
 * Extracts the return type from an endpoint function.
 */
type EndpointResult<E> = E extends CorsairEndpoint<any, any, infer Res>
	? Res
	: never;

/**
 * Return type for the before hook, containing optionally updated context and args.
 */
export type BeforeHookResult<Ctx, Args> = {
	ctx: Ctx;
	args: Args;
	continue?: boolean;
	passToAfter?: string;
};

/**
 * Type for endpoint hooks used internally by the bind function.
 */
export type EndpointHooks = {
	before?: (
		ctx: Record<string, unknown>,
		args: unknown,
	) =>
		| BeforeHookResult<Record<string, unknown>, unknown>
		| Promise<BeforeHookResult<Record<string, unknown>, unknown>>;
	after?: (
		ctx: Record<string, unknown>,
		res: unknown,
		passToAfter?: string,
	) => void | Promise<void>;
};

/**
 * Type for webhook hooks used internally by the bind function.
 */
export type WebhookHooks = {
	before?: (
		ctx: Record<string, unknown>,
		request: unknown,
	) =>
		| BeforeHookResult<Record<string, unknown>, unknown>
		| Promise<BeforeHookResult<Record<string, unknown>, unknown>>;
	after?: (
		ctx: Record<string, unknown>,
		response: unknown,
		passToAfter?: string,
	) => void | Promise<void>;
};

/**
 * Recursively maps an endpoint tree to a hooks map with the same structure.
 * Each endpoint gets optional before/after hooks.
 */
type CorsairEndpointHooksMap<Endpoints extends EndpointTree> = {
	[K in keyof Endpoints]?: Endpoints[K] extends CorsairEndpoint
		? {
				/**
				 * Hook that runs before the endpoint is executed.
				 * @param ctx - The endpoint context
				 * @param args - The endpoint arguments
				 * @returns An object containing the updated context and args to pass to the endpoint
				 */
				before?: (
					ctx: EndpointContext<Endpoints[K]>,
					args: EndpointArgs<Endpoints[K]>,
				) =>
					| BeforeHookResult<
							EndpointContext<Endpoints[K]>,
							EndpointArgs<Endpoints[K]>
					  >
					| Promise<
							BeforeHookResult<
								EndpointContext<Endpoints[K]>,
								EndpointArgs<Endpoints[K]>
							>
					  >;
				/**
				 * Hook that runs after the endpoint is executed.
				 * @param ctx - The endpoint context
				 * @param res - The endpoint result
				 * @param passToAfter - Optional string passed from the before hook
				 */
				after?: (
					ctx: EndpointContext<Endpoints[K]>,
					res: EndpointResult<Endpoints[K]>,
					passToAfter?: string,
				) => void | Promise<void>;
			}
		: Endpoints[K] extends EndpointTree
			? CorsairEndpointHooksMap<Endpoints[K]>
			: never;
};

// ─────────────────────────────────────────────────────────────────────────────
// Hook Types for Webhooks
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Extracts the context type from a webhook handler.
 */
type WebhookContext<W> = W extends CorsairWebhook<infer Ctx, any, any>
	? Ctx
	: W extends { handler: CorsairWebhookHandler<infer Ctx, any, any> }
		? Ctx
		: never;

/**
 * Extracts the payload type from a webhook handler.
 */
type WebhookPayload<W> = W extends CorsairWebhook<any, infer P, any>
	? P
	: W extends { handler: CorsairWebhookHandler<any, infer P, any> }
		? P
		: never;

/**
 * Extracts the response data type from a webhook handler.
 */
type WebhookResponseData<W> = W extends CorsairWebhook<any, any, infer R>
	? R
	: W extends { handler: CorsairWebhookHandler<any, any, infer R> }
		? R
		: never;

/**
 * Recursively maps a webhook tree to a hooks map with the same structure.
 * Each webhook gets optional before/after hooks.
 */
type CorsairWebhookHooksMap<Webhooks extends WebhookTree> = {
	[K in keyof Webhooks]?: Webhooks[K] extends CorsairWebhook<any, any, any>
		? {
				/**
				 * Hook that runs before the webhook is processed.
				 * @param ctx - The webhook context
				 * @param request - The webhook request
				 * @returns An object containing the updated context and request to pass to the webhook handler
				 */
				before?: (
					ctx: WebhookContext<Webhooks[K]>,
					request: WebhookRequest<WebhookPayload<Webhooks[K]>>,
				) =>
					| BeforeHookResult<
							WebhookContext<Webhooks[K]>,
							WebhookRequest<WebhookPayload<Webhooks[K]>>
					  >
					| Promise<
							BeforeHookResult<
								WebhookContext<Webhooks[K]>,
								WebhookRequest<WebhookPayload<Webhooks[K]>>
							>
					  >;
				/**
				 * Hook that runs after the webhook is processed.
				 * @param ctx - The webhook context
				 * @param response - The webhook response
				 * @param passToAfter - Optional string passed from the before hook
				 */
				after?: (
					ctx: WebhookContext<Webhooks[K]>,
					response: WebhookResponse<WebhookResponseData<Webhooks[K]>>,
					passToAfter?: string,
				) => void | Promise<void>;
			}
		: Webhooks[K] extends WebhookTree
			? CorsairWebhookHooksMap<Webhooks[K]>
			: never;
};

// ─────────────────────────────────────────────────────────────────────────────
// Plugin Types
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Extracts ALL possible auth types from options, ignoring defaultAuthType.
 * Used for internal types like KeyBuilderContext where all auth types must be handled.
 */
type ExtractAllAuthTypes<Options> = 'authType' extends keyof Options
	? NonNullable<Options['authType']> extends AuthTypes
		? NonNullable<Options['authType']>
		: never
	: never;

/**
 * Context passed to keyBuilder as a discriminated union.
 * Check `ctx.authType` to narrow the type of `ctx.keys`.
 *
 * @template Options - The plugin options type
 * @template AuthConfig - Optional plugin auth config for extension fields
 *
 * @example
 * ```ts
 * keyBuilder: async (ctx) => {
 *   if (ctx.authType === 'api_key') {
 *     return await ctx.keys.get_api_key();
 *   } else if (ctx.authType === 'oauth_2') {
 *     return await ctx.keys.get_access_token();
 *   } else if (ctx.authType === 'bot_token') {
 *     return await ctx.keys.get_bot_token();
 *   } else if (ctx.authType === 'managed') {
 *     return await ctx.keys.get_access_token();
 *   } else if (ctx.authType === 'managed_pricing') {
 *     return resolveManagedPricingApiKey(ctx, { plugin: '…', cache });
 *   }
 *   return '';
 * }
 * ```
 */
export type KeyBuilderContext<
	Options extends Record<string, unknown>,
	AuthConfig extends PluginAuthConfig | undefined = undefined,
> = ExtractAllAuthTypes<Options> extends infer A
	? A extends AuthTypes
		? {
				/** The auth type - use this for narrowing ctx.keys */
				authType: A;
				/** Plugin-specific options */
				options: Options;
				/** Account-level key manager - type narrows based on authType check */
				keys: AccountKeyManagerFor<A, AuthConfig>;
				/** Tenant ID for this request (always set; defaults to 'default' in single-tenant) */
				tenantId: string;
				/**
				 * True when withTenant explicitly named this plugin's account.
				 * If that account lacks credentials, do not substitute a configured
				 * default login. Other key builder entry points may omit this flag.
				 */
				hasExplicitAccount?: boolean;
				/** Hub config when createCorsair({ hub: ... }) is configured */
				hub?: HubConfig;
				/**
				 * Explorer shortPath for the endpoint being invoked (e.g. `scrape.run`).
				 * Set by the runtime on endpoint calls only; forwarded to Hub for metering.
				 * Credit prices live in Hub — not in the OSS SDK.
				 */
				meteredOperationId?: string;
			}
		: never
	: never;

/**
 * Type for the keyBuilder callback function that retrieves the authentication key.
 * The keyBuilder has access to the keys manager to retrieve or refresh tokens as needed.
 * @template Options - The options type for the plugin
 * @template AuthConfig - Optional plugin auth config for extension fields
 */
export type CorsairKeyBuilder<
	Options extends Record<string, unknown>,
	AuthConfig extends PluginAuthConfig | undefined = undefined,
> = (
	ctx: KeyBuilderContext<Options, AuthConfig>,
	source: 'endpoint' | 'webhook',
) => string | Promise<string>;

/**
 * Base keyBuilder type used internally for type compatibility.
 * Uses `any` to avoid contravariance issues when plugins are stored in arrays.
 */
export type CorsairKeyBuilderBase = (
	ctx: any,
	source: 'endpoint' | 'webhook',
) => string | Promise<string>;

/**
 * Result of a BYO subscribe: the routing key Hub uses to map inbound provider
 * webhooks back to this tenant, plus the verification secret Hub stores so it
 * can verify those webhooks (e.g. Outlook `clientState`).
 */
export type CorsairPluginSubscribeResult = {
	webhookLink: WebhookTenantMatch;
	webhookSecret?: string;
};

/**
 * BYO-mode subscribe capability. In managed mode Hub subscribes; in BYO the app
 * holds the token, so the plugin arms the provider subscription (Outlook
 * `POST /subscriptions`, Gmail `users.watch`) using the account token and
 * returns the routing link + verification secret to report to Hub. Return null
 * to skip (e.g. missing integration credentials). `ctx` is the same account
 * context keyBuilder receives; typed `any` here to match CorsairKeyBuilderBase's
 * array-variance handling.
 */
export type CorsairPluginSubscribe = (
	ctx: any,
	input: { webhookUrl: string },
) => Promise<CorsairPluginSubscribeResult | null>;

/**
 * What `revokeAccount` gets for the account being disconnected: the parts of
 * the keyBuilder's context a sign-out needs, plus `key`.
 */
export type RevokeAccountContext = {
	/**
	 * What the plugin's keyBuilder returned for an endpoint call on this
	 * account, so a managed or OAuth token has already been refreshed.
	 * Undefined for a plugin without a keyBuilder.
	 */
	key: string | undefined;
	/** The tenant the account belongs to. */
	tenantId: string;
	/** The plugin's options. */
	options?: Record<string, unknown>;
	/** Hub config when createCorsair({ hub: ... }) is configured. */
	hub?: HubConfig;
};

/**
 * Signs one account out at the provider when it is disconnected with
 * `revoke: true`, for a provider whose sign-out isn't an RFC 7009 revocation
 * endpoint (HighLevel's app uninstall, for one). Core calls it before the
 * account's row is deleted, with `ctx.key` from the plugin's own keyBuilder.
 * Answer:
 * - `'revoked'`: the provider ended the grant (or it was already gone).
 * - `'failed'`: the provider refused or the call failed.
 * - `'noToken'`: there was nothing to sign out, such as an API key.
 * - `'shared'`: left alone because another connection still needs the grant.
 *
 * Best effort: core counts a throw, or no answer within 15 s (`signal`
 * aborts), as `'failed'`, and disconnects either way. Never log the key.
 */
export type CorsairPluginRevokeAccount = (
	ctx: RevokeAccountContext,
	input: { signal: AbortSignal },
) => Promise<'revoked' | 'failed' | 'noToken' | 'shared'>;

/**
 * Defines a Corsair plugin with endpoints, webhooks, schema, and configuration.
 * @template Id - The plugin identifier (must be one of AllProviders)
 * @template Schema - The plugin schema for database services
 * @template Endpoints - The endpoint tree structure
 * @template Webhooks - The webhook tree structure
 * @template Options - Plugin-specific options (credentials, config, etc.)
 * @template DefaultAuthType - The default auth type when authType is optional and not specified
 * @template AuthConfig - Optional auth config for extending base auth fields with plugin-specific fields
 */
export type CorsairPlugin<
	Id extends AllProviders = AllProviders,
	Schema extends CorsairPluginSchema<
		Record<string, ZodTypeAny>
	> = CorsairPluginSchema<Record<string, ZodTypeAny>>,
	Endpoints extends EndpointTree = EndpointTree,
	Webhooks extends WebhookTree = WebhookTree,
	Options extends Record<string, unknown> = Record<string, unknown>,
	DefaultAuthType extends AuthTypes | undefined = AuthTypes | undefined,
	AuthConfig extends PluginAuthConfig | undefined =
		| PluginAuthConfig
		| undefined,
> = {
	/** Unique identifier for the plugin */
	id: Id;
	/** API endpoint definitions */
	endpoints?: Endpoints;
	/** Database schema for ORM services */
	schema?: Schema;
	/** Plugin-specific options (e.g. credentials, API keys, tokens) */
	options?: Options;
	/** Webhook handlers for incoming webhook events from external services */
	webhooks?: Webhooks;
	/** Hooks for endpoint handlers */
	hooks?: Endpoints extends EndpointTree
		? CorsairEndpointHooksMap<Endpoints>
		: never;
	/** Hooks for webhook handlers */
	webhookHooks?: Webhooks extends WebhookTree
		? CorsairWebhookHooksMap<Webhooks>
		: never;
	/**
	 * Top-level matcher to quickly determine if any webhook in this plugin
	 * should handle an incoming request. Acts as a first-level filter.
	 */
	pluginWebhookMatcher?: CorsairWebhookMatcher;
	/**
	 * Extracts the external identifier used to resolve a tenant for this webhook
	 * (for example Slack `team_id`, GitHub `installation.id`). Return null when
	 * the request cannot be mapped to a tenant.
	 */
	pluginTenantWebhookMatcher?: CorsairWebhookTenantMatcher;
	/** Refuse to dispatch a webhook when its routing key matches several accounts. */
	requireUniqueWebhookAccount?: boolean;
	/**
	 * How Hub checks and names this plugin's deliveries without running its
	 * webhook handlers. See `PluginWebhookContract`.
	 */
	webhookContract?: PluginWebhookContract;
	/**
	 * Resolves the external id to store on the account after OAuth so incoming
	 * webhooks can be routed to the correct tenant. Return null when unavailable.
	 */
	oauthWebhookTenantLinkResolver?: CorsairOAuthWebhookTenantLinkResolver;
	/**
	 * BYO-mode subscribe: arm the provider subscription on connect using the
	 * account token and return the routing link + verification secret for Hub.
	 * Absent for plugins that need no token-based subscribe (class-2 webhooks).
	 */
	subscribe?: CorsairPluginSubscribe;
	/**
	 * Provider-side sign-out run for each account disconnected with
	 * `revoke: true`. Replaces the RFC 7009 path (`oauthConfig.revokeUrl`) for
	 * this plugin. See `CorsairPluginRevokeAccount`.
	 */
	revokeAccount?: CorsairPluginRevokeAccount;
	/** Plugin-specific error handlers */
	errorHandlers?: CorsairErrorHandler;
	/**
	 * Async callback to retrieve the authentication key for API calls.
	 * The keyBuilder receives a typed context with access to the keys manager,
	 * allowing it to retrieve or refresh tokens as needed.
	 * @param ctx - Context with `options` and `keys` (the account-level key manager)
	 * @returns The authentication key string to use for API calls
	 */
	keyBuilder?: CorsairKeyBuilder<Options, AuthConfig>;
	/**
	 * When an endpoint fails with HTTP 401 and does not refresh the token
	 * itself, core refreshes it once (through the keyBuilder's `_refreshAuth`)
	 * and calls the endpoint again. Set false for a plugin whose endpoints
	 * decide on their own which 401s are worth a refresh.
	 * @default true
	 */
	refreshOnUnauthorized?: boolean;
	/**
	 * The provider itself can ask the person to approve a call (an endpoint throws
	 * ProviderApprovalRequiredError). Core then holds the call behind an approval
	 * link and gives the repeated call the person's choices as `ctx.approvalAnswers`.
	 * Needs the `provider_request` column on `corsair_permissions`.
	 */
	providerApprovals?: boolean;
	/**
	 * Set on a plugin that offers another plugin's operations through the vendor's
	 * own tools. A call its `covers` refuses fails before anything else happens.
	 */
	remoteTools?: RemoteToolCoverage;
	/**
	 * @internal Type-only field for inference. Do not set at runtime.
	 * Specifies the default auth type when authType is optional and not provided.
	 */
	__defaultAuthType?: DefaultAuthType;
	/**
	 * Auth config that extends the base auth fields with plugin-specific fields.
	 * Each auth type can define extra integration-level and/or account-level fields
	 * that will get auto-generated getters/setters on the key managers.
	 *
	 * @example
	 * ```ts
	 * authConfig: {
	 *   oauth_2: {
	 *     integration: ["topic_id"],
	 *     account: ["history_id"],
	 *   },
	 * }
	 * ```
	 */
	authConfig?: AuthConfig;
	/**
	 * Risk metadata for each endpoint in this plugin. Drives the permission system:
	 * riskLevel against the active mode determines the policy (allow / deny / require_approval).
	 * Also used by list_operations() and get_schema() to surface descriptions to the agent.
	 *
	 * Keys are dot-notation paths derived from `Endpoints` — only valid paths compile.
	 *
	 * @example
	 * ```ts
	 * endpointMeta: {
	 *   'issues.list':          { riskLevel: 'read' },
	 *   'issues.create':        { riskLevel: 'write' },
	 *   'repositories.delete':  { riskLevel: 'destructive', irreversible: true },
	 * }
	 * ```
	 */
	endpointMeta?: Endpoints extends EndpointTree
		? PluginEndpointMeta<Endpoints>
		: never;
	/**
	 * Operations this plugin has only on another way of connecting (an API key
	 * against a sign-in). They are not listed, and calling one throws an
	 * `OperationLockedError` that names the way that has it.
	 */
	lockedEndpoints?: LockedEndpoints;
	/**
	 * Zod input and output schemas for each endpoint, keyed by dot-notation path.
	 * Used by get_schema() to expose structured endpoint type information to the agent.
	 * Keys must match the endpoint dot-paths used in endpointMeta.
	 *
	 * @example
	 * ```ts
	 * endpointSchemas: {
	 *   'issues.list': { input: IssuesListInputSchema, output: IssuesListOutputSchema },
	 *   'issues.create': { input: IssuesCreateInputSchema, output: IssuesCreateOutputSchema },
	 * }
	 * ```
	 */
	endpointSchemas?: Record<string, { input?: ZodTypeAny; output?: ZodTypeAny }>;
	/**
	 * Zod schemas for each webhook, keyed by dot-notation path.
	 * Used by get_schema() to expose structured webhook type information to the agent.
	 * Keys must match the dot-paths of the webhook tree (e.g. 'messages.message').
	 *
	 * - `payload` — the type of `request.payload` in the before hook
	 * - `response` — the type of `response.data` in the after hook
	 * - `description` — optional human-readable description of what triggers this webhook
	 *
	 * @example
	 * ```ts
	 * webhookSchemas: {
	 *   'messages.message': { description: 'Fires when a message is posted', payload: MessageEventSchema, response: z.object({ ... }) },
	 * }
	 * ```
	 */
	webhookSchemas?: Record<
		string,
		{ description?: string; payload?: ZodTypeAny; response?: ZodTypeAny }
	>;
	/**
	 * OAuth 2.0 configuration for this plugin.
	 * When set, the CLI uses these values to drive the authorization flow
	 * instead of a hardcoded lookup table — so any OAuth provider works
	 * without changes to the CLI itself.
	 */
	oauthConfig?: OAuthConfig;
};

/**
 * OAuth 2.0 provider configuration, declared on the plugin so the CLI can
 * drive the authorization flow for any provider generically.
 */
export type OAuthConfig = {
	/** Human-readable provider name shown in CLI prompts, e.g. "Google". */
	providerName: string;
	/** Authorization endpoint URL, e.g. "https://accounts.google.com/o/oauth2/v2/auth". */
	authUrl: string;
	/** Token exchange endpoint URL. */
	tokenUrl: string;
	/** OAuth scopes to request. */
	scopes: string[];
	/**
	 * How client credentials are sent to the token endpoint.
	 * - `'body'` (default): client_id + client_secret sent as form body params (Google, etc.)
	 * - `'basic'`: Base64-encoded "client_id:client_secret" sent as an Authorization header (Spotify, etc.)
	 */
	tokenAuthMethod?: 'body' | 'basic';
	/**
	 * When true, the user must supply a pre-registered redirect URI rather than
	 * using an auto-generated localhost URL. Defaults to false.
	 */
	requiresRegisteredRedirect?: boolean;
	/**
	 * Extra query params merged into the authorization URL.
	 * e.g. `{ access_type: 'offline', prompt: 'consent' }` for Google offline access.
	 */
	authParams?: Record<string, string>;
	/**
	 * The provider requires PKCE (RFC 7636), as Canva does: the sign-in link
	 * carries an S256 `code_challenge` and the code exchange sends the matching
	 * `code_verifier`. Set `authParams.code_challenge_method` when the provider
	 * spells the method differently.
	 */
	pkce?: boolean;
	/**
	 * The provider refuses the `openid` scope without an OpenID Connect `nonce`,
	 * as Whop does: every sign-in link carries a fresh one. Nothing checks it
	 * afterwards, because Corsair never reads the ID token.
	 */
	nonce?: boolean;
	/**
	 * Overrides for the authorization-code exchange's form fields, for a
	 * provider that spells one its own way. Only `grant_type` today: Carta
	 * wants `{ grant_type: 'AUTHORIZATION_CODE' }`. Add a field here when a
	 * provider needs it; the code, redirect URI, PKCE verifier and client
	 * credentials always come from core.
	 */
	codeExchangeParams?: { grant_type: string };
	/**
	 * The provider's RFC 7009 token revocation endpoint. A disconnect with
	 * `revoke: true` POSTs the account's refresh token (else its access token)
	 * there as `token=…`, so the grant ends at the provider too. Plugins that
	 * share an endpoint are treated as sharing grants: a login still signed in
	 * under any of them is not revoked. Optional for Google: core knows
	 * https://oauth2.googleapis.com/revoke from Google's token endpoint.
	 */
	revokeUrl?: string;
};

/**
 * The full context type for a plugin, combining base context with typed services and options.
 * @template Schema - The plugin schema for database services
 * @template Options - Plugin-specific options
 * @template Endpoints - The endpoint tree structure
 * @template AuthConfig - Optional plugin auth config for extension fields
 */
export type CorsairPluginContext<
	Schema extends
		| CorsairPluginSchema<Record<string, ZodTypeAny>>
		| undefined = undefined,
	Options extends Record<string, unknown> | undefined = undefined,
	Endpoints extends EndpointTree | undefined = undefined,
	AuthConfig extends PluginAuthConfig | undefined = undefined,
> = CorsairContext<
	Endpoints extends EndpointTree ? BindEndpoints<Endpoints> : BoundEndpointTree
> &
	InferPluginEntities<Schema> & {
		/**
		 * Get the account ID for this plugin's tenant and integration.
		 * The result is cached after the first call.
		 */
		$getAccountId: () => Promise<string>;
		/**
		 * The resolved authentication key string for making API calls.
		 * This is populated by the keyBuilder before endpoint execution.
		 */
		key: string;
		/**
		 * The tenant ID for this context (when multi-tenancy is enabled).
		 * Available in webhook hooks and endpoint hooks.
		 */
		tenantId?: string;
		/** The person's answers to the provider's own requests for this call, oldest first; see `providerApprovals`. */
		approvalAnswers?: ProviderApprovalAnswer[];
	} & (Options extends undefined ? {} : { options: Options }) &
	// Include keys manager if authType is defined in options
	(ExtractAuthType<Options> extends AuthTypes
		? { keys: AccountKeyManagerFor<ExtractAuthType<Options>, AuthConfig> }
		: {});

/**
 * Self-hosted connect pages and/or permission review URLs.
 * Can coexist with `hub` — use hub for hosted connect while pointing permission
 * review links at your app via `approvalBaseUrl`.
 */
export type CorsairManualConfig = {
	/** Required for manual OAuth connect (`createLink`, connect page, callback). Omit if connect uses hub. */
	baseUrl?: string;
	/** OAuth callback URL registered with the provider. Required with `baseUrl` for manual connect. */
	redirectUri?: string;
	/**
	 * Base URL for permission review links, e.g. `https://app.example.com/approve`.
	 * Corsair appends `/{token}` when a gated operation blocks so agents receive
	 * an actionable link. Optional — set this or use hub for hosted approval UI.
	 */
	approvalBaseUrl?: string;
	/** Customize the agent-facing message when OAuth is missing (manual connect only). */
	onAuthMissing?: (opts: {
		plugin: string;
		connectUrl: string;
		state: string;
	}) => string;
	/**
	 * Customize the message returned to agents when an operation requires approval.
	 * Receives the resolved approval URL. When omitted and a URL is available,
	 * Corsair uses a default message instructing the user to visit the link.
	 */
	onApprovalRequired?: (opts: { approvalUrl: string }) => string;
};

/**
 * Global permissions configuration on `createCorsair({ permissions: ... })`.
 * Controls approval timeouts and sync/async blocking behavior.
 * Distinct from per-plugin `permissions: { mode, overrides }` on each plugin.
 */
export type CorsairPermissionsOptions = {
	/**
	 * How long a pending permission request remains valid before expiring.
	 * Accepts duration strings: '10m', '1h', '30s', '2h30m'.
	 * Defaults to '10m' if not specified.
	 */
	timeout: string;
	/**
	 * What to do when a permission request expires without a response.
	 * - `'deny'`    → the action is automatically denied (recommended)
	 * - `'approve'` → the action is automatically approved (use only in low-risk setups)
	 */
	onTimeout: 'deny' | 'approve';
	/**
	 * How blocked permission requests are handled.
	 * - `'synchronous'`  → the tool call blocks (polls the DB) until the user approves or denies.
	 * - `'asynchronous'` → the tool call returns immediately with a blocked result.
	 * - A no-arg function → called per-request, return value selects the mode dynamically.
	 * Defaults to `'asynchronous'` if not specified.
	 */
	mode?:
		| 'synchronous'
		| 'asynchronous'
		| (() => 'synchronous' | 'asynchronous');
	/**
	 * @deprecated Use `manual.onApprovalRequired` instead. TODO: delete ~April 2026.
	 */
	formatAsyncMessage?: (opts: {
		token: string;
		id: string;
		plugin: string;
		endpoint: string;
		args: unknown;
	}) => string;
};

/**
 * Configuration for creating a Corsair integration with plugins.
 * @template Plugins - Array of plugin definitions
 */
export type CorsairIntegration<Plugins extends readonly CorsairPlugin[]> = {
	/** Database connection for ORM entities (e.g. `slack.api.messages.post(...)` for API, `slack.db.messages.findByEntityId(...)` for DB) */
	database?: CorsairDatabaseInput;
	/**
	 * Remap Corsair logical table names (`corsair_events`, etc.) to physical
	 * table names in your database. Omitted keys keep the default `corsair_*` name.
	 */
	dbTables?: CorsairDbTables;
	/** Array of plugin definitions to include */
	plugins: Plugins;
	/** If true, enables tenant-scoped access via `withTenant()` */
	multiTenancy?: boolean;
	/**
	 * Allow several accounts per tenant and plugin. Off (default): one account,
	 * and connecting a different identity replaces it.
	 */
	multiAccount?: boolean;
	/** Root-level error handlers that apply when plugin-specific handlers are not defined */
	errorHandlers?: CorsairErrorHandler;
	/**
	 * Key Encryption Key (KEK) for envelope encryption. Used to encrypt/decrypt
	 * Data Encryption Keys (DEK) stored in the database. Required alongside
	 * `database` to use integration-level `keys`; omit both to get a proxy that
	 * throws a clear error on first access. Not used in cloud mode (`ck_cloud_`).
	 */
	kek?: string;
	/**
	 * Encrypt entity documents and event payloads with the account data key
	 * before they are written. Defaults to false. The Postgres full-text index
	 * cannot see plaintext while this is on: the stored document is a single
	 * ciphertext field. `search` still takes `data` filters (see encryptedSearch).
	 */
	encryptDataAtRest?: boolean;
	/**
	 * How entity `search` answers `data` filters while encryptDataAtRest is on.
	 * Each candidate row is opened and checked in memory. `prefilter` names the
	 * candidates from an index kept beside the ciphertext; without one, search
	 * reads the newest rows in batches, up to `maxScanRows` (5000 by default).
	 */
	encryptedSearch?: EncryptedSearchOptions;
	/**
	 * Global permissions configuration — approval timeouts and sync/async blocking.
	 * Pair with per-plugin `permissions: { mode, overrides }` on each plugin.
	 */
	permissions?: CorsairPermissionsOptions;
	/** Self-hosted connect and/or permission review configuration. Can coexist with `hub`. */
	manual?: CorsairManualConfig;
	/**
	 * Corsair Hub configuration for hosted OAuth connect flows.
	 * Omit entirely to disable Hub. When provided, `projectApiKey` and
	 * `signingSecret` are required and validated at init.
	 */
	hub?: HubConfigInput;
} & CorsairDeprecatedApprovalConfig;

/**
 * @deprecated `approval` was renamed to `permissions` on createCorsair.
 * Prefer `permissions: { timeout, onTimeout, mode }`. Removed ~May 2026.
 */
export type CorsairDeprecatedApprovalConfig = {
	/**
	 * @deprecated Renamed to `permissions`. Use `createCorsair({ permissions: { ... } })` instead.
	 */
	approval?: CorsairPermissionsOptions;
};
