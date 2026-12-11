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
import {
	CARTA_AUTHORIZE_URL,
	CARTA_SCOPES,
	CARTA_TOKEN_URL,
	cartaScopes,
	createCartaTokenResolver,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	cartaEndpointSchemas,
	cartaEndpointsNested,
	cartaEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CartaEndpointInputs,
	CartaEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CartaSchema } from './schema';

export type CartaPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/**
	 * The default tenant's app (`api_key`): the client id and secret Carta
	 * issued for the firm's or company's own app, and the scopes it was
	 * granted (separated by spaces or commas; every scope when left out).
	 * Left out, the plugin reads the account's stored `client_id`, `api_key`
	 * (the secret) and `scopes`.
	 */
	clientId?: string;
	clientSecret?: string;
	scopes?: string;
	/** An access token for the Carta API, sent as is. Default tenant only. */
	key?: string;
	hooks?: InternalCartaPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cartaEndpointsNested>;
};

/**
 * `api_key` is the client credentials grant: the app's client secret is the
 * stored `api_key`, with its `client_id` and the `scopes` it was granted.
 * `oauth_2` is a Carta user's sign-in (authorization code); the user picks
 * the firms the token reaches on Carta's consent screen.
 */
export const cartaAuthConfig = {
	api_key: {
		account: ['client_id', 'scopes'] as const,
	},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type CartaContext = CorsairPluginContext<
	typeof CartaSchema,
	CartaPluginOptions,
	undefined,
	typeof cartaAuthConfig
>;

export type CartaKeyBuilderContext = KeyBuilderContext<
	CartaPluginOptions,
	typeof cartaAuthConfig
>;

export type CartaBoundEndpoints = BindEndpoints<typeof cartaEndpointsNested>;

export type CartaEndpoints = {
	[Id in keyof CartaEndpointOutputs]: CorsairEndpoint<
		CartaContext,
		CartaEndpointInputs[Id],
		CartaEndpointOutputs[Id]
	>;
};

export { cartaEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const cartaEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof cartaEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCartaPlugin<T extends CartaPluginOptions> = CorsairPlugin<
	'carta',
	typeof CartaSchema,
	typeof cartaEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof cartaAuthConfig
>;

export type InternalCartaPlugin = BaseCartaPlugin<CartaPluginOptions>;

export type ExternalCartaPlugin<T extends CartaPluginOptions> =
	BaseCartaPlugin<T>;

export function carta<const T extends CartaPluginOptions>(
	// Safe: every CartaPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CartaPluginOptions & T = {} as CartaPluginOptions & T,
): ExternalCartaPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createCartaTokenResolver();
	return {
		id: 'carta',
		schema: CartaSchema,
		options: options,
		hooks: options.hooks,
		endpoints: cartaEndpointsNested,
		authConfig: cartaAuthConfig,
		oauthConfig: {
			providerName: 'Carta',
			// Carta's code exchange wants the grant type in capitals; refresh
			// takes the usual `refresh_token` (guides: authorization code flow).
			codeExchangeParams: { grant_type: 'AUTHORIZATION_CODE' },
			authUrl: CARTA_AUTHORIZE_URL,
			tokenUrl: CARTA_TOKEN_URL,
			scopes: CARTA_SCOPES,
			// Carta takes the client id and secret only as HTTP Basic, on the
			// code exchange and on refresh (guides: authorization code flow).
			tokenAuthMethod: 'basic',
		},
		endpointMeta: cartaEndpointMeta,
		endpointSchemas: cartaEndpointSchemas,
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
		keyBuilder: async (ctx: CartaKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const tenant = ctx.tenantId ?? 'default';
			const local = tenant === 'default' ? options : undefined;
			if (local?.key) return local.key;
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'carta',
					tokenUrl: CARTA_TOKEN_URL,
					tokenAuthMethod: 'basic',
				});
			}
			const explicit =
				local?.clientSecret !== undefined || local?.clientId !== undefined;
			const [clientSecret, clientId, storedScopes] = explicit
				? [local?.clientSecret, local?.clientId, undefined]
				: await Promise.all([
						tryGetStoredKey(() => ctx.keys?.get_api_key()),
						tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
						tryGetStoredKey(() => ctx.keys?.get_scopes?.()),
					]);
			// A `scopes` option wins on the default tenant, with option or stored credentials.
			const scopes = local?.scopes ?? storedScopes;
			if (!clientSecret || !clientId) {
				throw new AuthMissingError('carta', 'api_key');
			}
			const credential = {
				clientId,
				clientSecret,
				scopes: cartaScopes(scopes),
			};
			// Core's one-time refresh after a 401 on a read mints a new token (Y63).
			(ctx as Record<string, unknown>)._refreshAuth = () =>
				resolveToken(tenant, credential, true);
			return resolveToken(tenant, credential);
		},
	} satisfies InternalCartaPlugin;
}

export { CARTA_SCOPES, CARTA_TOKEN_URL } from './auth';
export {
	CARTA_OPERATION_IDS,
	createCartaOperation,
	getCartaInputSchema,
	getCartaOutputSchema,
} from './endpoints';
export type {
	CartaEndpointInputs,
	CartaEndpointOutputs,
	CartaJsonValue,
	CartaOperationId,
} from './endpoints/types';
export {
	CartaEndpointInputSchemas,
	CartaEndpointOutputSchemas,
} from './endpoints/types';
