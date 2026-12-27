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
	RAINDROP_OAUTH_AUTH_URL,
	RAINDROP_OAUTH_TOKEN_URL,
	tryGetStoredKey,
} from './client';
import {
	raindropEndpointMeta as generatedEndpointMeta,
	raindropEndpointSchemas,
	raindropEndpointsNested,
} from './endpoints/catalog';
import type {
	RaindropEndpointInputs,
	RaindropEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { RaindropSchema } from './schema';

export type RaindropPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/**
	 * A Raindrop.io test token (App Management Console > your app > Test
	 * token) or an OAuth access token, used as is for the default tenant.
	 * Another tenant uses its own connection. `managed` ignores it.
	 */
	key?: string;
	hooks?: InternalRaindropPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof raindropEndpointsNested>;
};

/**
 * `oauth_2`: an app registered in Raindrop's App Management Console; access
 * tokens "expire after two weeks" and are refreshed with the refresh token.
 * `api_key`: the app's test token, which reaches only the account that made
 * the app and doesn't expire. `managed`: people sign in through Corsair Hub,
 * which holds the app and renews the token. All are sent as
 * `Authorization: Bearer`.
 */
export const raindropAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type RaindropContext = CorsairPluginContext<
	typeof RaindropSchema,
	RaindropPluginOptions,
	undefined,
	typeof raindropAuthConfig
>;

export type RaindropKeyBuilderContext = KeyBuilderContext<
	RaindropPluginOptions,
	typeof raindropAuthConfig
>;

export type RaindropBoundEndpoints = BindEndpoints<
	typeof raindropEndpointsNested
>;

export type RaindropEndpoints = {
	[Id in keyof RaindropEndpointOutputs]: CorsairEndpoint<
		RaindropContext,
		RaindropEndpointInputs[Id],
		RaindropEndpointOutputs[Id]
	>;
};

export { raindropEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const raindropEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof raindropEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseRaindropPlugin<T extends RaindropPluginOptions> = CorsairPlugin<
	'raindrop',
	typeof RaindropSchema,
	typeof raindropEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof raindropAuthConfig
>;

export type InternalRaindropPlugin = BaseRaindropPlugin<RaindropPluginOptions>;

export type ExternalRaindropPlugin<T extends RaindropPluginOptions> =
	BaseRaindropPlugin<T>;

export function raindrop<const T extends RaindropPluginOptions>(
	// Safe: every RaindropPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: RaindropPluginOptions & T = {} as RaindropPluginOptions & T,
): ExternalRaindropPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'raindrop',
		schema: RaindropSchema,
		options: options,
		hooks: options.hooks,
		endpoints: raindropEndpointsNested,
		webhooks: {},
		authConfig: raindropAuthConfig,
		oauthConfig: {
			providerName: 'Raindrop.io',
			authUrl: RAINDROP_OAUTH_AUTH_URL,
			tokenUrl: RAINDROP_OAUTH_TOKEN_URL,
			// Raindrop has no scopes: an app reaches the whole account.
			scopes: [],
			tokenAuthMethod: 'body',
			// Raindrop sends the code only to the redirect URL set on the app.
			requiresRegisteredRedirect: true,
		},
		endpointMeta: raindropEndpointMeta,
		endpointSchemas: raindropEndpointSchemas,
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
		keyBuilder: async (ctx: RaindropKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Corsair's Raindrop app issued the token. A missing connection never
			// falls back to the key option, which is someone's own account.
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('raindrop', 'managed');
				const token = await tryGetStoredKey(() =>
					resolveManagedAccessToken(ctx, 'raindrop'),
				);
				if (!token) throw new AuthMissingError('raindrop', 'managed');
				return token;
			}
			// The key option is the default tenant's; another tenant uses its own connection.
			if (options.key && ctx.tenantId === 'default') return options.key;
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('raindrop', 'oauth_2');
				// Raindrop's token route takes a JSON body ("POST request with body
				// parameters (JSON)"); core stores the new pair after a refresh.
				return getOAuthAccessToken(ctx, {
					plugin: 'raindrop',
					tokenUrl: RAINDROP_OAUTH_TOKEN_URL,
					tokenAuthMethod: 'body',
					bodyFormat: 'json',
				});
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('raindrop', 'api_key');
			return storedKey;
		},
	} satisfies InternalRaindropPlugin;
}

export {
	RAINDROP_API_BASE,
	RAINDROP_OAUTH_AUTH_URL,
	RAINDROP_OAUTH_TOKEN_URL,
} from './client';
export {
	createRaindropOperation,
	getRaindropInputSchema,
	getRaindropOutputSchema,
	RAINDROP_OPERATION_IDS,
} from './endpoints';
export type {
	RaindropEndpointInputs,
	RaindropEndpointOutputs,
	RaindropJsonValue,
	RaindropOperationId,
} from './endpoints/types';
export {
	RaindropEndpointInputSchemas,
	RaindropEndpointOutputSchemas,
} from './endpoints/types';
