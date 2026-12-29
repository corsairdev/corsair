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
	bingwebmasterEndpointSchemas,
	bingwebmasterEndpointsNested,
	bingwebmasterEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BingwebmasterEndpointInputs,
	BingwebmasterEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BingwebmasterSchema } from './schema';

export type BingwebmasterPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Authorize a Bing Webmaster OAuth app for a verified website. */
	key?: string;
	hooks?: InternalBingwebmasterPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bingwebmasterEndpointsNested>;
};

/**
 * A Bing Webmaster sign-in per connected account: through your own OAuth app
 * (`oauth_2`) or Corsair's (`managed`).
 */
export const bingwebmasterAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type BingwebmasterContext = CorsairPluginContext<
	typeof BingwebmasterSchema,
	BingwebmasterPluginOptions,
	undefined,
	typeof bingwebmasterAuthConfig
>;

export type BingwebmasterKeyBuilderContext = KeyBuilderContext<
	BingwebmasterPluginOptions,
	typeof bingwebmasterAuthConfig
>;

export type BingwebmasterBoundEndpoints = BindEndpoints<
	typeof bingwebmasterEndpointsNested
>;

export type BingwebmasterEndpoints = {
	[Id in keyof BingwebmasterEndpointOutputs]: CorsairEndpoint<
		BingwebmasterContext,
		BingwebmasterEndpointInputs[Id],
		BingwebmasterEndpointOutputs[Id]
	>;
};

export { bingwebmasterEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const bingwebmasterEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof bingwebmasterEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseBingwebmasterPlugin<T extends BingwebmasterPluginOptions> =
	CorsairPlugin<
		'bingwebmaster',
		typeof BingwebmasterSchema,
		typeof bingwebmasterEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof bingwebmasterAuthConfig
	>;

export type InternalBingwebmasterPlugin =
	BaseBingwebmasterPlugin<BingwebmasterPluginOptions>;

export type ExternalBingwebmasterPlugin<T extends BingwebmasterPluginOptions> =
	BaseBingwebmasterPlugin<T>;

export function bingwebmaster<const T extends BingwebmasterPluginOptions>(
	// Safe: every BingwebmasterPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BingwebmasterPluginOptions &
		T = {} as BingwebmasterPluginOptions & T,
): ExternalBingwebmasterPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'bingwebmaster',
		schema: BingwebmasterSchema,
		options: options,
		hooks: options.hooks,
		endpoints: bingwebmasterEndpointsNested,
		webhooks: {},
		authConfig: bingwebmasterAuthConfig,
		oauthConfig: {
			providerName: 'Bing Webmaster',
			authUrl: 'https://www.bing.com/webmasters/oauth/authorize',
			tokenUrl: 'https://www.bing.com/webmasters/oauth/token',
			tokenAuthMethod: 'body',
			scopes: ['webmaster.manage'],
		},
		endpointMeta: bingwebmasterEndpointMeta,
		endpointSchemas: bingwebmasterEndpointSchemas,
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
		keyBuilder: async (ctx: BingwebmasterKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Before `key`: a one-click account never runs as the owner of a static token.
			// Core leaves ctx.authType out when it has no account storage.
			if (
				ctx.authType === 'managed' ||
				(ctx.authType === undefined && options.authType === 'managed')
			) {
				if (!ctx.keys) throw new AuthMissingError('bingwebmaster', 'managed');
				return resolveManagedAccessToken(ctx, 'bingwebmaster');
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;

			if (!ctx.keys) throw new AuthMissingError('bingwebmaster', 'oauth_2');
			return getOAuthAccessToken(ctx, {
				plugin: 'bingwebmaster',
				tokenUrl: 'https://www.bing.com/webmasters/oauth/token',
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalBingwebmasterPlugin;
}

export {
	BINGWEBMASTER_OPERATION_IDS,
	createBingwebmasterOperation,
	getBingwebmasterInputSchema,
	getBingwebmasterOutputSchema,
} from './endpoints';
export type {
	BingwebmasterEndpointInputs,
	BingwebmasterEndpointOutputs,
	BingwebmasterJsonValue,
	BingwebmasterOperationId,
} from './endpoints/types';
export {
	BingwebmasterEndpointInputSchemas,
	BingwebmasterEndpointOutputSchemas,
} from './endpoints/types';
