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
import { tryGetStoredKey } from './client';
import {
	bitlyEndpointSchemas,
	bitlyEndpointsNested,
	bitlyEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BitlyEndpointInputs,
	BitlyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BitlySchema } from './schema';

export type BitlyPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** A Bitly access token (Settings > API > Generate token, or an OAuth token) for manual authentication. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api-ssl.bitly.com/v4.
	 */
	baseUrl?: string;
	hooks?: InternalBitlyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bitlyEndpointsNested>;
};

/** OAuth authorization code with your own Bitly app (`oauth_2`), or a manually issued access token (`api_key`). */
export const bitlyAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type BitlyContext = CorsairPluginContext<
	typeof BitlySchema,
	BitlyPluginOptions,
	undefined,
	typeof bitlyAuthConfig
>;

export type BitlyKeyBuilderContext = KeyBuilderContext<
	BitlyPluginOptions,
	typeof bitlyAuthConfig
>;

export type BitlyBoundEndpoints = BindEndpoints<typeof bitlyEndpointsNested>;

export type BitlyEndpoints = {
	[Id in keyof BitlyEndpointOutputs]: CorsairEndpoint<
		BitlyContext,
		BitlyEndpointInputs[Id],
		BitlyEndpointOutputs[Id]
	>;
};

export { bitlyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const bitlyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof bitlyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;
const tokenUrl = 'https://api-ssl.bitly.com/oauth/access_token';
/** Bitly OAuth has no scopes: a token acts as the user who signed in. */
export const BITLY_DEFAULT_SCOPES: readonly string[] = [];
const defaultScopes = BITLY_DEFAULT_SCOPES;

export type BaseBitlyPlugin<T extends BitlyPluginOptions> = CorsairPlugin<
	'bitly',
	typeof BitlySchema,
	typeof bitlyEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof bitlyAuthConfig
>;

export type InternalBitlyPlugin = BaseBitlyPlugin<BitlyPluginOptions>;

export type ExternalBitlyPlugin<T extends BitlyPluginOptions> =
	BaseBitlyPlugin<T>;

/**
 * The auth type a `key` option picks: `api_key` for a non-empty key, the
 * default for an empty one, and either for a key typed only as `string` or
 * one that may be left out (unless it can only be empty).
 */
type BitlyKeyAuthType<T> = T extends { key: infer Key }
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
export type BitlyAuthTypeFor<T extends BitlyPluginOptions> = T extends {
	authType: infer Chosen extends NonNullable<BitlyPluginOptions['authType']>;
}
	? Chosen
	: 'authType' extends keyof T
		? NonNullable<T['authType']> | BitlyKeyAuthType<T>
		: BitlyKeyAuthType<T>;

export function bitly<
	// No options passed: nothing to infer, so nothing is picked but the default.
	const T extends BitlyPluginOptions = Record<never, never>,
>(
	// Safe: every BitlyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: T = {} as T,
): ExternalBitlyPlugin<
	Omit<T, 'authType'> & { authType: BitlyAuthTypeFor<T> }
> {
	// The runtime choice below is the one BitlyAuthTypeFor<T> names; the
	// picked type replaces the passed `authType` rather than intersecting it.
	const options = {
		...incomingOptions,
		authType:
			incomingOptions.authType ??
			(incomingOptions.key ? 'api_key' : defaultAuthType),
	} as BitlyPluginOptions & T & { authType: BitlyAuthTypeFor<T> };
	return {
		id: 'bitly',
		schema: BitlySchema,
		options: options,
		hooks: options.hooks,
		endpoints: bitlyEndpointsNested,
		webhooks: {},
		authConfig: bitlyAuthConfig,
		oauthConfig: {
			providerName: 'Bitly',
			authUrl: 'https://bitly.com/oauth/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			scopes: [...defaultScopes],
		},
		endpointMeta: bitlyEndpointMeta,
		endpointSchemas: bitlyEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: BitlyKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source !== 'endpoint') return '';
			// Core leaves ctx.authType unset without account storage: a managed
			// configuration still never falls back to options.key.
			if (ctx.authType === undefined && options.authType === 'managed') {
				// No account storage either: say the connection is missing.
				if (!(ctx as { keys?: unknown }).keys)
					throw new AuthMissingError('bitly', 'managed');
				return resolveManagedAccessToken(ctx, 'bitly');
			}
			if (ctx.authType === 'managed') {
				// Corsair's Bitly app issued the token. Bitly tokens don't expire and
				// come without a refresh token; options.key never stands in for one.
				return resolveManagedAccessToken(ctx, 'bitly');
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'bitly',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('bitly', 'api_key');
			return storedKey;
		},
	} satisfies InternalBitlyPlugin;
}

export {
	BITLY_OPERATION_IDS,
	createBitlyOperation,
	getBitlyInputSchema,
	getBitlyOutputSchema,
} from './endpoints';
export type {
	BitlyEndpointInputs,
	BitlyEndpointOutputs,
	BitlyJsonValue,
	BitlyOperationId,
} from './endpoints/types';
export {
	BitlyEndpointInputSchemas,
	BitlyEndpointOutputSchemas,
} from './endpoints/types';
