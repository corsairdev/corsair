import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import type { BluebeamRegion } from './client';
import { baseUrlOf, bluebeamOrigins, tryGetStoredKey } from './client';
import {
	bluebeamEndpointSchemas,
	bluebeamEndpointsNested,
	bluebeamEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BluebeamEndpointInputs,
	BluebeamEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BluebeamSchema } from './schema';

export type BluebeamPluginOptions = {
	authType?: 'oauth_2';
	/** Bluebeam Studio OAuth token for standalone or unscoped default calls. */
	key?: string;
	/** Choose before sign-in. Authorization and code exchange use one region per client. */
	region?: BluebeamRegion;
	/** OAuth application client ID for standalone subscription calls. */
	clientId?: string;
	hooks?: InternalBluebeamPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bluebeamEndpointsNested>;
};

export const bluebeamAuthConfig = {
	oauth_2: { account: ['region'] as const },
} as const satisfies PluginAuthConfig;

export type BluebeamContext = CorsairPluginContext<
	typeof BluebeamSchema,
	BluebeamPluginOptions,
	undefined,
	typeof bluebeamAuthConfig
>;

export type BluebeamKeyBuilderContext = KeyBuilderContext<
	BluebeamPluginOptions,
	typeof bluebeamAuthConfig
>;

export type BluebeamBoundEndpoints = BindEndpoints<
	typeof bluebeamEndpointsNested
>;

export type BluebeamEndpoints = {
	[Id in keyof BluebeamEndpointOutputs]: CorsairEndpoint<
		BluebeamContext,
		BluebeamEndpointInputs[Id],
		BluebeamEndpointOutputs[Id]
	>;
};

export { bluebeamEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const bluebeamEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof bluebeamEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseBluebeamPlugin<T extends BluebeamPluginOptions> = CorsairPlugin<
	'bluebeam',
	typeof BluebeamSchema,
	typeof bluebeamEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof bluebeamAuthConfig
>;

export type InternalBluebeamPlugin = BaseBluebeamPlugin<BluebeamPluginOptions>;

export type ExternalBluebeamPlugin<T extends BluebeamPluginOptions> =
	BaseBluebeamPlugin<T>;

export function bluebeam<const T extends BluebeamPluginOptions>(
	// Safe: every BluebeamPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BluebeamPluginOptions & T = {} as BluebeamPluginOptions & T,
): ExternalBluebeamPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const origin = bluebeamOrigins[options.region ?? 'us'];
	return {
		id: 'bluebeam',
		schema: BluebeamSchema,
		options: options,
		hooks: options.hooks,
		endpoints: bluebeamEndpointsNested,
		webhooks: {},
		authConfig: bluebeamAuthConfig,
		oauthConfig: {
			providerName: 'Bluebeam',
			authUrl: origin + '/oauth2/authorize',
			tokenUrl: origin + '/oauth2/token',
			scopes: ['full_user', 'offline_access'],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: bluebeamEndpointMeta,
		endpointSchemas: bluebeamEndpointSchemas,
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
		keyBuilder: async (ctx: BluebeamKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const saved = await tryGetStoredKey(async () =>
				ctx.keys?.get_access_token?.(),
			);
			const refresh = await tryGetStoredKey(async () =>
				ctx.keys?.get_refresh_token?.(),
			);
			if (ctx.keys && refresh) {
				const tenantId = ctx.tenantId ?? 'default';
				const base = await baseUrlOf({ tenantId, options, keys: ctx.keys });
				return getOAuthAccessToken(ctx, {
					plugin: 'bluebeam',
					tokenUrl: base + '/oauth2/token',
					tokenAuthMethod: 'basic',
				});
			}
			if (saved) return saved;
			// Older SDKs cannot distinguish an explicit account from an unscoped
			// database call. A factory token is safe only for standalone use there.
			const unscoped =
				'hasExplicitAccount' in ctx
					? ctx.hasExplicitAccount === false
					: !ctx.keys && !('database' in ctx && ctx.database);
			if (unscoped && (ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;
			throw new AuthMissingError('bluebeam', 'oauth_2');
		},
	} satisfies InternalBluebeamPlugin;
}

export {
	BLUEBEAM_OPERATION_IDS,
	createBluebeamOperation,
	getBluebeamInputSchema,
	getBluebeamOutputSchema,
} from './endpoints';
export type {
	BluebeamEndpointInputs,
	BluebeamEndpointOutputs,
	BluebeamJsonValue,
	BluebeamOperationId,
} from './endpoints/types';
export {
	BluebeamEndpointInputSchemas,
	BluebeamEndpointOutputSchemas,
} from './endpoints/types';
