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
import { tryGetStoredKey } from './client';
import {
	cleverreachEndpointSchemas,
	cleverreachEndpointsNested,
	cleverreachEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CleverReachEndpointInputs,
	CleverReachEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CleverReachSchema } from './schema';
import {
	cleverreachWebhookSchemas,
	cleverreachWebhooks,
	matchCleverReachWebhook,
	protectCleverReachWebhookHooks,
} from './webhooks';

export type CleverReachPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Override the requested CleverReach OAuth scopes. */
	scopes?: string[];
	/** A CleverReach OAuth access token for manual authentication (from your own CleverReach OAuth app; tokens last 30 days). */
	key?: string;
	/**
	 * Optional API base override for the default tenant (a proxy in front of
	 * CleverReach). Defaults to https://rest.cleverreach.com. Named tenants
	 * always call https://rest.cleverreach.com, so their tokens never go to a
	 * host set in the plugin options.
	 */
	baseUrl?: string;
	hooks?: InternalCleverReachPlugin['hooks'];
	webhookHooks?: InternalCleverReachPlugin['webhookHooks'];
	/**
	 * Webhook tokens for the default tenant, read before the ones
	 * webhooks.register stores on it: `verify=<token>` (the token its endpoint
	 * answers CleverReach's check with), `call=<call_token>` and
	 * `secret=<secret>` per registration made elsewhere, separated by spaces.
	 * Not needed when webhooks.register makes the registrations.
	 */
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cleverreachEndpointsNested>;
};

/** OAuth authorization code with your own CleverReach app (`oauth_2`), or a manually issued access token (`api_key`). */
export const cleverreachAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type CleverReachContext = CorsairPluginContext<
	typeof CleverReachSchema,
	CleverReachPluginOptions,
	undefined,
	typeof cleverreachAuthConfig
>;

export type CleverReachKeyBuilderContext = KeyBuilderContext<
	CleverReachPluginOptions,
	typeof cleverreachAuthConfig
>;

export type CleverReachBoundEndpoints = BindEndpoints<
	typeof cleverreachEndpointsNested
>;

export type CleverReachEndpoints = {
	[Id in keyof CleverReachEndpointOutputs]: CorsairEndpoint<
		CleverReachContext,
		CleverReachEndpointInputs[Id],
		CleverReachEndpointOutputs[Id]
	>;
};

export { cleverreachEndpointSchemas };
// receiver.deleted's encrypted email, for a registration secret kept elsewhere.
export {
	decryptCleverReachValue,
	parseCleverReachWebhookSecret,
} from './webhooks';

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const cleverreachEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof cleverreachEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://rest.cleverreach.com/oauth/token.php';
/** CleverReach scopes that cover every operation in this plugin; turn the same ones on for your app (Account > Extras > REST API). CleverReach grants only the scopes the app has, whatever the request asks. */
export const CLEVERREACH_DEFAULT_SCOPES = [
	'oa_basic',
	'oa_receivers',
	'oa_reports',
	'oa_forms',
	'oa_flows',
	'oa_mailings',
	'oa_ssl',
	'oa_webhooks',
] as const;
const defaultScopes = CLEVERREACH_DEFAULT_SCOPES;

export type BaseCleverReachPlugin<T extends CleverReachPluginOptions> =
	CorsairPlugin<
		'cleverreach',
		typeof CleverReachSchema,
		typeof cleverreachEndpointsNested,
		typeof cleverreachWebhooks,
		T,
		typeof defaultAuthType,
		typeof cleverreachAuthConfig
	>;

export type InternalCleverReachPlugin =
	BaseCleverReachPlugin<CleverReachPluginOptions>;

export type ExternalCleverReachPlugin<T extends CleverReachPluginOptions> =
	BaseCleverReachPlugin<T>;

/**
 * The auth type a `key` option picks: `api_key` for a non-empty key, the
 * default for an empty one, and either for a key typed only as `string` or
 * one that may be left out (unless it can only be empty).
 */
type CleverReachKeyAuthType<T> = T extends { key: infer Key }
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
export type CleverReachAuthTypeFor<T extends CleverReachPluginOptions> =
	T extends {
		authType: infer Chosen extends NonNullable<
			CleverReachPluginOptions['authType']
		>;
	}
		? Chosen
		: 'authType' extends keyof T
			? NonNullable<T['authType']> | CleverReachKeyAuthType<T>
			: CleverReachKeyAuthType<T>;

export function cleverreach<
	// No options passed: nothing to infer, so nothing is picked but the default.
	const T extends CleverReachPluginOptions = Record<never, never>,
>(
	// Safe: every CleverReachPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: T = {} as T,
): ExternalCleverReachPlugin<
	Omit<T, 'authType'> & { authType: CleverReachAuthTypeFor<T> }
> {
	// The runtime choice below is the one CleverReachAuthTypeFor<T> names; the
	// picked type replaces the passed `authType` rather than intersecting it.
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	} as CleverReachPluginOptions & T & { authType: CleverReachAuthTypeFor<T> };
	return {
		id: 'cleverreach',
		schema: CleverReachSchema,
		options: options,
		hooks: options.hooks,
		endpoints: cleverreachEndpointsNested,
		webhooks: cleverreachWebhooks,
		webhookSchemas: cleverreachWebhookSchemas,
		webhookHooks: protectCleverReachWebhookHooks(options.webhookHooks),
		authConfig: cleverreachAuthConfig,
		oauthConfig: {
			providerName: 'CleverReach',
			authUrl: 'https://rest.cleverreach.com/oauth/authorize.php',
			tokenUrl,
			tokenAuthMethod: 'body',
			scopes: [...(options.scopes ?? defaultScopes)],
			authParams: { grant: 'basic' },
		},
		endpointMeta: cleverreachEndpointMeta,
		endpointSchemas: cleverreachEndpointSchemas,
		// No tenant matcher: a delivery names no CleverReach account; each
		// tenant's endpoint URL names its tenant.
		pluginWebhookMatcher: matchCleverReachWebhook,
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
		keyBuilder: async (ctx: CleverReachKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// verify=<token> call=<call_token> secret=<secret>: the default
				// tenant's option first, then what webhooks.register stored.
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				return [isDefaultTenant ? options.webhookSecret : undefined, stored]
					.filter(Boolean)
					.join(' ');
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'cleverreach',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('cleverreach', 'api_key');
			return storedKey;
		},
	} satisfies InternalCleverReachPlugin;
}

export {
	CLEVERREACH_OPERATION_IDS,
	createCleverReachOperation,
	getCleverReachInputSchema,
	getCleverReachOutputSchema,
} from './endpoints';
export type {
	CleverReachEndpointInputs,
	CleverReachEndpointOutputs,
	CleverReachJsonValue,
	CleverReachOperationId,
} from './endpoints/types';
export {
	CleverReachEndpointInputSchemas,
	CleverReachEndpointOutputSchemas,
} from './endpoints/types';
