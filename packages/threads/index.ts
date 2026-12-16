import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import {
	getThreadsAccessToken,
	renewTokenOnReads,
	THREADS_OAUTH_ACCOUNT_FIELDS,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	threadsEndpointMeta as generatedEndpointMeta,
	threadsEndpointSchemas,
	threadsEndpointsNested,
} from './endpoints/catalog';
import type {
	ThreadsEndpointInputs,
	ThreadsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ThreadsSchema } from './schema';
import {
	matchThreadsTenantWebhook,
	matchThreadsWebhook,
	protectThreadsWebhookHooks,
	resolveThreadsOAuthWebhookTenantLink,
	threadsWebhookSchemas,
	threadsWebhooks,
} from './webhooks';

export type ThreadsPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Override the requested Threads OAuth scopes. */
	scopes?: string[];
	/** A long-lived Threads user access token for manual authentication. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://graph.threads.com/v1.0.
	 */
	baseUrl?: string;
	hooks?: InternalThreadsPlugin['hooks'];
	webhookHooks?: InternalThreadsPlugin['webhookHooks'];
	/**
	 * The Threads app secret that signs webhook deliveries
	 * (`X-Hub-Signature-256`). Defaults to the connected app's client secret.
	 */
	webhookSecret?: string;
	/** The verify token entered in the App Dashboard's Threads webhook settings. */
	webhookVerifyToken?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof threadsEndpointsNested>;
};

/**
 * OAuth authorization code with your own Threads app (`oauth_2`), sign-in
 * through Corsair's Threads app (`managed`), or a manually issued access token
 * (`api_key`). A managed account needs no extra fields: Hub swaps the sign-in
 * token for a 60-day one and extends it, so the plugin only reads the token.
 */
export const threadsAuthConfig = {
	api_key: {},
	oauth_2: { account: THREADS_OAUTH_ACCOUNT_FIELDS },
	managed: {},
} as const satisfies PluginAuthConfig;

export type ThreadsContext = CorsairPluginContext<
	typeof ThreadsSchema,
	ThreadsPluginOptions,
	undefined,
	typeof threadsAuthConfig
>;

export type ThreadsKeyBuilderContext = KeyBuilderContext<
	ThreadsPluginOptions,
	typeof threadsAuthConfig
>;

export type ThreadsBoundEndpoints = BindEndpoints<
	typeof threadsEndpointsNested
>;

export type ThreadsEndpoints = {
	[Id in keyof ThreadsEndpointOutputs]: CorsairEndpoint<
		ThreadsContext,
		ThreadsEndpointInputs[Id],
		ThreadsEndpointOutputs[Id]
	>;
};

export { threadsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const threadsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof threadsEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://graph.threads.com/oauth/access_token';
/** Threads permissions that cover every operation in this plugin. threads_basic is required; the rest need Meta's app review before people outside the app's testers can grant them. */
export const THREADS_DEFAULT_SCOPES = [
	'threads_basic',
	'threads_content_publish',
	'threads_read_replies',
	'threads_manage_replies',
	'threads_manage_insights',
	'threads_manage_mentions',
	'threads_keyword_search',
	'threads_delete',
	'threads_location_tagging',
	'threads_profile_discovery',
] as const;
const defaultScopes = THREADS_DEFAULT_SCOPES;

export type BaseThreadsPlugin<T extends ThreadsPluginOptions> = CorsairPlugin<
	'threads',
	typeof ThreadsSchema,
	typeof threadsEndpointsNested,
	typeof threadsWebhooks,
	T,
	typeof defaultAuthType,
	typeof threadsAuthConfig
>;

export type InternalThreadsPlugin = BaseThreadsPlugin<ThreadsPluginOptions>;

export type ExternalThreadsPlugin<T extends ThreadsPluginOptions> =
	BaseThreadsPlugin<T>;

/**
 * The auth type a `key` option picks: `api_key` for a non-empty key, the
 * default for an empty one, and either for a key typed only as `string` or
 * one that may be left out (unless it can only be empty).
 */
type ThreadsKeyAuthType<T> = T extends { key: infer Key }
	? Key extends ''
		? typeof defaultAuthType
		: string extends Key
			? 'api_key' | typeof defaultAuthType
			: Key extends string
				? 'api_key'
				: typeof defaultAuthType
	: 'key' extends keyof T
		? [NonNullable<T[Extract<'key', keyof T>]>] extends ['']
			? typeof defaultAuthType
			: 'api_key' | typeof defaultAuthType
		: typeof defaultAuthType;

/**
 * The auth type the factory picks: the one passed, `api_key` when a non-empty
 * `key` is passed, otherwise {@link defaultAuthType}. An `authType` that may be
 * left out keeps every outcome (options typed as the plugin's options type
 * keep them all); an explicit `undefined` counts as unset.
 */
export type ThreadsAuthTypeFor<T extends ThreadsPluginOptions> = T extends {
	authType: infer Chosen extends NonNullable<ThreadsPluginOptions['authType']>;
}
	? Chosen
	: 'authType' extends keyof T
		? NonNullable<T['authType']> | ThreadsKeyAuthType<T>
		: ThreadsKeyAuthType<T>;

export function threads<
	// No options passed: nothing to infer, so nothing is picked but the default.
	const T extends ThreadsPluginOptions = Record<never, never>,
>(
	// Safe: every ThreadsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: T = {} as T,
): ExternalThreadsPlugin<
	Omit<T, 'authType'> & { authType: ThreadsAuthTypeFor<T> }
> {
	// The runtime choice below is the one ThreadsAuthTypeFor<T> names; the
	// picked type replaces the passed `authType` rather than intersecting it.
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	} as ThreadsPluginOptions & T & { authType: ThreadsAuthTypeFor<T> };
	return {
		id: 'threads',
		schema: ThreadsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: renewTokenOnReads(threadsEndpointsNested, generatedEndpointMeta),
		webhooks: threadsWebhooks,
		webhookSchemas: threadsWebhookSchemas,
		webhookHooks: protectThreadsWebhookHooks(options.webhookHooks),
		authConfig: threadsAuthConfig,
		oauthConfig: {
			providerName: 'Threads',
			authUrl: 'https://threads.com/oauth/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			scopes: [...(options.scopes ?? defaultScopes)],
		},
		endpointMeta: threadsEndpointMeta,
		endpointSchemas: threadsEndpointSchemas,
		pluginWebhookMatcher: matchThreadsWebhook,
		pluginTenantWebhookMatcher: matchThreadsTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveThreadsOAuthWebhookTenantLink,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: ThreadsKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// The option is the default tenant's; a named tenant uses its own app's secret.
				if (isDefaultTenant && options.webhookSecret) {
					return options.webhookSecret;
				}
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (stored) return stored;
				if (ctx.authType === 'oauth_2') {
					const credentials = await ctx.keys.get_integration_credentials();
					return credentials.client_secret ?? '';
				}
				return '';
			}
			if (ctx.authType === 'oauth_2') {
				// Your own Threads app connected through Corsair Hub: Hub keeps its
				// secret, swaps the sign-in token for a 60-day one and extends it on
				// /oauth/refresh, as it does for managed sign-in. With the secret
				// here (self-hosted), the plugin swaps and extends the token itself.
				if (ctx.hub) {
					const credentials = await ctx.keys.get_integration_credentials();
					if (!credentials.client_secret) {
						return getOAuthAccessToken(ctx, { plugin: 'threads', tokenUrl });
					}
				}
				return getThreadsAccessToken(ctx);
			}
			// Managed tokens live with the SDK and are renewed through Hub, which
			// holds Corsair's app secret: the plugin never swaps or extends them
			// itself. Hub's refresh is also what renewTokenOnReads calls (through
			// `_refreshAuth`) when Threads rejects a token.
			if (ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'threads');
			}
			// Core leaves authType off the context when no database is configured.
			// A managed plugin never falls back to a key passed in options.
			if (options.authType === 'managed') {
				throw new AuthMissingError('threads', 'managed');
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('threads', 'api_key');
			return storedKey;
		},
	} satisfies InternalThreadsPlugin;
}

export {
	createThreadsOperation,
	getThreadsInputSchema,
	getThreadsOutputSchema,
	THREADS_OPERATION_IDS,
} from './endpoints';
export type {
	ThreadsEndpointInputs,
	ThreadsEndpointOutputs,
	ThreadsJsonValue,
	ThreadsOperationId,
} from './endpoints/types';
export {
	ThreadsEndpointInputSchemas,
	ThreadsEndpointOutputSchemas,
} from './endpoints/types';
