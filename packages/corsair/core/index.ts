import type { CorsairDatabase } from '../db/kysely/database';
import { createCorsairDatabase } from '../db/kysely/database';
import type { EncryptedSearchOptions } from '../db/kysely/orm';
import type { HubConfig } from '../hub';
import { resolveHubConfigInput } from '../hub';
import {
	CORSAIR_TUNNEL_PATH,
	CORSAIR_TUNNEL_ZONE,
} from '../hub/tunnel/constants';
import { createMissingConfigProxy } from './auth/errors';
import type {
	CorsairSingleTenantClient,
	CorsairTenantWrapper,
	WithTenantOptions,
} from './client';
import { buildCorsairClient, buildIntegrationKeys } from './client';
import { buildCloudCorsair, hasCloudBaseUrl } from './cloud';
import { resolveRootPermissionsConfig } from './config/resolve-root-permissions';
import { buildManagementNamespace } from './management';
import { buildPermissionsNamespace } from './permissions';
import type {
	CorsairIntegration,
	CorsairManualConfig,
	CorsairPermissionsOptions,
	CorsairPlugin,
} from './plugins';

// ─────────────────────────────────────────────────────────────────────────────
// Internal access for CLI tooling
// ─────────────────────────────────────────────────────────────────────────────

export const CORSAIR_INTERNAL = Symbol.for('corsair:internal');

export type CorsairInternalConfig = {
	plugins: readonly CorsairPlugin[];
	database: CorsairDatabase | undefined;
	kek: string;
	multiTenancy: boolean;
	multiAccount: boolean;
	permissions?: CorsairPermissionsOptions;
	manual?: CorsairManualConfig;
	hub?: HubConfig;
	encryptDataAtRest: boolean;
	encryptedSearch?: EncryptedSearchOptions;
	/** Single-tenant only: a client held to the named accounts, for a hub envelope that names one. */
	boundClient?: (accounts: Record<string, string>) => object;
};

// ─────────────────────────────────────────────────────────────────────────────
// Main Corsair Factory Functions
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Creates a Corsair integration with multi-tenancy enabled.
 * Returns a wrapper with a `withTenant()` method to scope operations to specific tenants,
 * and a `keys` property for integration-level key management.
 * @param config - Configuration with plugins, database, and multiTenancy: true
 * @returns A tenant wrapper with `withTenant(tenantId)` method and integration-level `keys`
 */
export function createCorsair<const Plugins extends readonly CorsairPlugin[]>(
	config: CorsairIntegration<Plugins> & { multiTenancy: true },
): CorsairTenantWrapper<Plugins>;

/**
 * Creates a Corsair integration without multi-tenancy.
 * Returns a direct client instance with both plugin APIs and integration-level keys.
 * @param config - Configuration with plugins and optional database
 * @returns A Corsair client instance with plugin APIs and integration-level `keys`
 */
export function createCorsair<const Plugins extends readonly CorsairPlugin[]>(
	config: CorsairIntegration<Plugins> & { multiTenancy?: false | undefined },
): CorsairSingleTenantClient<Plugins>;

/**
 * Main factory function that creates a Corsair integration.
 * Can return either a direct client or a multi-tenant wrapper depending on configuration.
 * @param config - Configuration object with plugins, database, and optional multi-tenancy
 * @returns Either a direct client (with keys) or a tenant wrapper (with keys)
 */
export function createCorsair<const Plugins extends readonly CorsairPlugin[]>(
	config: CorsairIntegration<Plugins>,
): CorsairSingleTenantClient<Plugins> | CorsairTenantWrapper<Plugins> {
	if (config.multiAccount === true && !config.multiTenancy) {
		throw new Error(
			'createCorsair: multiAccount requires multiTenancy: accounts are chosen per tenant with withTenant(tenantId, { accounts })',
		);
	}

	if (
		config.hub?.projectApiKey?.startsWith('ck_cloud_') &&
		hasCloudBaseUrl(config.hub)
	) {
		return buildCloudCorsair(config);
	}

	const resolvedDatabase = config.database
		? createCorsairDatabase(config.database, { dbTables: config.dbTables })
		: undefined;

	// Empty kek is tolerated at construction (plugin-only clients, env-less build
	// steps); it's rejected where used — key access via createMissingConfigProxy,
	// OAuth state signing/verification in core/auth/state.ts, and any write while
	// encryptDataAtRest is on.
	const kek = config.kek ?? '';

	// Build integration-level keys when database + KEK are configured;
	// otherwise a proxy throws a clear error on first key access.
	type IntegrationKeysType = ReturnType<typeof buildIntegrationKeys<Plugins>>;

	const integrationKeys: IntegrationKeysType =
		resolvedDatabase && kek
			? buildIntegrationKeys(config.plugins, resolvedDatabase, kek)
			: createMissingConfigProxy<IntegrationKeysType>(
					!!resolvedDatabase,
					!!kek,
				);

	const rootPermissions = resolveRootPermissionsConfig(config);

	const internalConfig: CorsairInternalConfig = {
		plugins: config.plugins,
		database: resolvedDatabase,
		kek,
		multiTenancy: !!config.multiTenancy,
		multiAccount: config.multiAccount === true,
		permissions: rootPermissions,
		manual: config.manual,
		hub: config.hub
			? resolveHubConfigInput({
					...config.hub,
					multiAccount: config.multiAccount === true,
				})
			: undefined,
		encryptDataAtRest: config.encryptDataAtRest === true,
		encryptedSearch: config.encryptedSearch,
	};

	const permissions = buildPermissionsNamespace(resolvedDatabase);
	const manage = buildManagementNamespace(internalConfig);

	if (config.multiTenancy) {
		const tenantWrapper = Object.assign(
			{
				withTenant: (tenantId: string, options?: WithTenantOptions) => {
					if (!tenantId) {
						throw new Error(
							'corsair.withTenant(tenantId): tenantId must be a non-empty string',
						);
					}
					const client = buildCorsairClient(config.plugins, {
						database: resolvedDatabase,
						tenantId,
						kek,
						rootErrorHandlers: config.errorHandlers,
						permissionsOptions: rootPermissions,
						manualConfig: config.manual,
						hubConfig: internalConfig.hub,
						internalConfig,
						accounts: options?.accounts ?? {},
						connectLinks: options?.connectLinks,
					});
					return Object.assign(client as object, {
						[CORSAIR_INTERNAL]: internalConfig,
					}) as unknown as typeof client;
				},
				keys: integrationKeys,
				permissions,
				manage,
			},
			{ [CORSAIR_INTERNAL]: internalConfig },
		);
		maybeStartConnectLoop(tenantWrapper, internalConfig.hub);
		maybeStartTunnel(tenantWrapper, internalConfig.hub);
		return tenantWrapper;
	}

	const options = {
		database: resolvedDatabase,
		tenantId: undefined,
		kek,
		rootErrorHandlers: config.errorHandlers,
		permissionsOptions: rootPermissions,
		manualConfig: config.manual,
		hubConfig: internalConfig.hub,
		internalConfig,
	};
	const client = buildCorsairClient(config.plugins, options);
	internalConfig.boundClient = (accounts) =>
		buildCorsairClient(config.plugins, { ...options, accounts });

	const singleTenant = Object.assign({}, client, {
		keys: integrationKeys,
		permissions,
		manage,
		[CORSAIR_INTERNAL]: internalConfig,
	}) as CorsairSingleTenantClient<Plugins>;
	maybeStartConnectLoop(singleTenant, internalConfig.hub);
	maybeStartTunnel(singleTenant, internalConfig.hub);
	return singleTenant;
}

function maybeStartConnectLoop(
	instance: unknown,
	hub: HubConfig | undefined,
): void {
	// Only dev keys use connect; prod is out of scope. Delegate the execution-flag
	// decision to startConnectLoop (the single owner of the "flag is off" warning) —
	// short-circuiting on the flag here would swallow that warning silently.
	if (!hub?.projectApiKey?.startsWith('ck_dev_')) {
		return;
	}
	void import('../hub/connect/loop')
		.then((m) => m.startConnectLoop(instance))
		.catch(() => {});
}

export function shouldStartTunnel(hub: HubConfig | undefined): boolean {
	if (!hub?.projectApiKey?.startsWith('ck_dev_')) return false;
	// A `ck_dev_` key tunnels automatically (like Clerk's `pk_test_`). No config.
	// Opt out with `tunnel: false` or CORSAIR_TUNNEL=0.
	return hub.tunnel !== false && process.env.CORSAIR_TUNNEL !== '0';
}

const activeTunnels: Set<string> = ((
	globalThis as typeof globalThis & {
		__corsairTunnels?: Set<string>;
	}
).__corsairTunnels ??= new Set<string>());

const TUNNEL_RESTART_MIN_MS = 1_000;
const TUNNEL_RESTART_MAX_MS = 30_000;

/**
 * Keep a dev tunnel alive. frpc has no supervisor — a death (laptop sleep,
 * network blip, frps restart) leaves the tunnel down until the app process
 * restarts, and the Hub keeps delivering to the dead URL. Restart on death with
 * capped exponential backoff; a healthy start resets the backoff. The
 * Hub-owned slug is sticky, so a restart re-registers the same public URL.
 * Extracted from the spawn so the restart wiring is unit-testable.
 */
export function superviseTunnel(opts: {
	start: (onClose: () => void) => Promise<unknown>;
	schedule?: (fn: () => void, ms: number) => void;
	minDelayMs?: number;
	maxDelayMs?: number;
}): void {
	const schedule =
		opts.schedule ?? ((fn, ms) => void setTimeout(fn, ms).unref?.());
	const min = opts.minDelayMs ?? TUNNEL_RESTART_MIN_MS;
	const max = opts.maxDelayMs ?? TUNNEL_RESTART_MAX_MS;
	let delay = min;
	const run = (): void => {
		// One restart per attempt, latched per attempt (not globally). A dead
		// attempt can signal twice — runTunnel's fail() rejects the promise and
		// kills the child, whose exit later fires onClose, possibly *after* the
		// next attempt already started. onClose is bound to this attempt's
		// `restart`, so a superseded attempt's late signal no-ops here instead of
		// spawning an overlapping frpc process.
		let ended = false;
		const restart = (): void => {
			if (ended) return;
			ended = true;
			schedule(run, delay);
			delay = Math.min(delay * 2, max);
		};
		void opts
			.start(restart)
			.then(() => {
				delay = min;
			})
			.catch(restart);
	};
	run();
}

function maybeStartTunnel(
	_instance: unknown,
	hub: HubConfig | undefined,
): void {
	if (!shouldStartTunnel(hub)) return;
	const key = hub!.projectApiKey;
	if (activeTunnels.has(key)) return;
	const port = Number(process.env.PORT);
	if (!Number.isInteger(port) || port < 1 || port > 65535) {
		console.error(
			'[corsair] PORT is not set — dev tunnel skipped. Set PORT to your app port, or run `corsair http <port>`.',
		);
		return;
	}
	activeTunnels.add(key);
	// Everything below is internal Corsair infra, not dev config: the Hub owns
	// the slug and the share host is a constant. `cfg`/env are advanced overrides.
	const cfg = typeof hub!.tunnel === 'object' ? hub!.tunnel : {};
	const shareHost =
		process.env.CORSAIR_FRP_HOST ?? cfg.shareHost ?? CORSAIR_TUNNEL_ZONE;
	superviseTunnel({
		start: (onClose) =>
			import('../hub/tunnel/run-tunnel')
				.then((m) =>
					m.runTunnel({
						port,
						apiUrl: hub!.apiUrl,
						apiKey: key,
						shareHost,
						onClose,
					}),
				)
				.then(({ url }) => {
					console.log(`[corsair] tunnel active: ${url}${CORSAIR_TUNNEL_PATH}`);
				})
				.catch((err: unknown) => {
					console.warn(
						`[corsair] tunnel down: ${err instanceof Error ? err.message : String(err)}. Retrying — run \`corsair setup\` if it doesn't recover.`,
					);
					throw err;
				}),
	});
}

// ─────────────────────────────────────────────────────────────────────────────
// Re-exports
// ─────────────────────────────────────────────────────────────────────────────

export type { EventLoggingContext } from '../plugins/utils/events';
// Event logging utilities for plugins
export { logEvent, logEventFromContext } from '../plugins/utils/events';
export type { Account } from './account-lookup';
export { AccountSelectionError } from './account-lookup';
export type {
	AccountFieldNames,
	AccountKeyManagerFor,
	BaseAuthFieldConfig,
	BaseKeyManager,
	IntegrationFieldNames,
	IntegrationKeyManagerFor,
	OAuth2IntegrationCredentials,
	PluginAuthConfig,
	TokenResponse,
} from './auth';
// Auth utilities and types
export {
	AuthMissingError,
	BASE_AUTH_FIELDS,
	CorsairKekMissingError,
	createAccountKeyManager,
	createIntegrationKeyManager,
	decryptConfig,
	decryptDEK,
	decryptWithDEK,
	encryptConfig,
	encryptDEK,
	encryptWithDEK,
	exchangeCodeForTokens,
	generateDEK,
	getOAuthAccessToken,
	initializeAccountDEK,
	initializeIntegrationDEK,
	OAuthRefreshError,
	ReconnectRequiredError,
	reEncryptConfig,
} from './auth';
// Agent chats namespace
export type {
	AgentMessageRole,
	AgentReply,
	ChatHandle,
	ChatMessage,
	ChatSummary,
	CorsairChatsNamespace,
	CreateChatResult,
} from './chats';
// Core types
export type {
	CorsairClient,
	CorsairSingleTenantClient,
	CorsairTenantWrapper,
} from './client';
export type {
	CorsairCloudConfig,
	CorsairCloudInstance,
	CorsairCloudInstanceHandle,
	CorsairCloudManage,
	CorsairCloudRegistry,
} from './cloud';
// Cloud surface (corsairCloud)
export { corsairCloud } from './cloud';
export type * from './cloud/v1';
// Corsair Cloud management API: error type and wire shapes
export { CloudApiError } from './cloud/v1';
// Connect link utilities
export type { ResolveConnectLinkResult } from './connect';
export { resolveConnectLink } from './connect';
// Constants
export type {
	AllProviders,
	AuthTypes,
	BaseProviders,
	PickAuth,
} from './constants';
export { formatProviderDisplayName, ProviderDisplayNames } from './constants';
// Endpoint types
export type {
	BindEndpoints,
	BoundEndpointFn,
	BoundEndpointTree,
	CorsairContext,
	CorsairEndpoint,
	EndpointPathsOf,
	EndpointTree,
} from './endpoints';
export type { LockedEndpoints } from './endpoints/locked';
export { OperationLockedError } from './endpoints/locked';
// Error handling types
export type {
	CorsairErrorHandler,
	ErrorContext,
	ErrorHandler,
	ErrorHandlerAndMatchFunction,
	ErrorMatcher,
	RetryStrategies,
	RetryStrategy,
} from './errors';
// Inspection types
export type {
	DocSchemaFieldRow,
	DocSchemaShape,
	DocsApiEndpoint,
	DocsDbEntity,
	DocsDbFilterField,
	DocsWebhook,
	EndpointSchemaResult,
	IntrospectPluginForDocsResult,
	ListOperationsOptions,
	PluginDocsIntrospection,
} from './inspect';
export { formatDocSchemaShape, introspectPluginForDocs } from './inspect';
// The readonly check lives in callPluginDb, not on the entity clients.
export {
	callPluginDb,
	DB_METHOD_RISK,
	decodeDbArgs,
	encodeDbArgs,
} from './management/db';
// The runtime plane throws this one, so a caller needs it to tell a provider
// failure from a transport failure. CloudApiError extends it.
export { ManagementApiError } from './management/errors';
export type {
	AccountModes,
	CorsairPermissionsNamespace,
	EnforcePermissionOptions,
	EnforcePermissionResult,
	ModeScope,
	PluginModes,
	ProviderApprovalAnswer,
	ProviderApprovalChoice,
	ProviderApprovalRequest,
} from './permissions';
export {
	activeMode,
	assertModeAllows,
	assertReadonlyAllowed,
	isReadonlyScopeActive,
	PermissionRequiredError,
	ProviderApprovalRequiredError,
	ReadonlyForbiddenError,
	runReadonly,
	runWithMode,
} from './permissions';
// Plugin types
export type {
	BeforeHookResult,
	CorsairIntegration,
	CorsairKeyBuilder,
	CorsairKeyBuilderBase,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairPluginRevokeAccount,
	CorsairPluginSubscribe,
	CorsairPluginSubscribeResult,
	EndpointHooks,
	EndpointJob,
	EndpointMetaEntry,
	EndpointRiskLevel,
	KeyBuilderContext,
	OAuthConfig,
	PermissionMode,
	PermissionPolicy,
	PluginEndpointMeta,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
	RevokeAccountContext,
	WebhookHooks,
} from './plugins';
export type {
	OperationCoverage,
	RemoteToolCoverage,
} from './plugins/coverage';
export { NotCoveredError } from './plugins/coverage';
// Workflow runs namespace
export type {
	CorsairRunsNamespace,
	WorkflowRun,
	WorkflowRunStatus,
	WorkflowRunStep,
} from './runs';
// Utility types
export type { Bivariant, UnionToIntersection } from './utils';
// Webhook types
export type {
	BindWebhooks,
	BoundWebhook,
	BoundWebhookTree,
	CorsairOAuthWebhookTenantLinkResolver,
	CorsairWebhook,
	CorsairWebhookHandler,
	CorsairWebhookMatcher,
	CorsairWebhookTenantMatcher,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookContractRequest,
	WebhookHandshakeResponse,
	WebhookPathsOf,
	WebhookRequest,
	WebhookResponse,
	WebhookSubscribeErrorCode,
	WebhookSubscribeRequest,
	WebhookSubscription,
	WebhookTenantMatch,
	WebhookTree,
} from './webhooks';
export {
	getWebhookSubscription,
	setWebhookSubscription,
	WebhookSubscribeError,
} from './webhooks';
export type {
	ApplyChangesResult,
	EntityChange,
} from './webhooks/changes';
export {
	ApplyChangesError,
	applyChanges,
	saveChanges,
} from './webhooks/changes';
export { googleChannelSubscribe } from './webhooks/google-channel-subscribe';
export {
	MS_GRAPH_API_BASE,
	msGraphSubscribe,
} from './webhooks/ms-graph-subscribe';
export {
	collectPluginWebhookMatchers,
	matchWebhookPlugin,
	matchWebhookPluginAndTenant,
	type PluginWebhookMatchers,
	type WebhookPluginTenantMatch,
} from './webhooks/tenant-match';
export {
	asRecord,
	decodePubSubData,
	extractMicrosoftGraphValidationToken,
	firstString,
	getHeader,
	isMicrosoftGraphValidationHandshake,
	readBodyRecord,
	readQueryParam,
	toExternalId,
} from './webhooks/tenant-match-utils';
// Workflows namespace
export type {
	CorsairWorkflowsNamespace,
	TriggerRunResult,
	WorkflowStatus,
	WorkflowSummary,
} from './workflows';
