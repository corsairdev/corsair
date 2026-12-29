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
	quireEndpointMeta as generatedEndpointMeta,
	quireEndpointSchemas,
	quireEndpointsNested,
} from './endpoints/catalog';
import type {
	QuireEndpointInputs,
	QuireEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { QuireSchema } from './schema';

export type QuirePluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	hooks?: InternalQuirePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof quireEndpointsNested>;
};

/** OAuth credentials and refresh tokens are managed by Corsair. */
export const quireAuthConfig = {
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type QuireContext = CorsairPluginContext<
	typeof QuireSchema,
	QuirePluginOptions,
	undefined,
	typeof quireAuthConfig
>;

export type QuireKeyBuilderContext = KeyBuilderContext<
	QuirePluginOptions,
	typeof quireAuthConfig
>;

export type QuireBoundEndpoints = BindEndpoints<typeof quireEndpointsNested>;

export type QuireEndpoints = {
	[Id in keyof QuireEndpointOutputs]: CorsairEndpoint<
		QuireContext,
		QuireEndpointInputs[Id],
		QuireEndpointOutputs[Id]
	>;
};

export { quireEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const quireEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof quireEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseQuirePlugin<T extends QuirePluginOptions> = CorsairPlugin<
	'quire',
	typeof QuireSchema,
	typeof quireEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof quireAuthConfig
>;

export type InternalQuirePlugin = BaseQuirePlugin<QuirePluginOptions>;

export type ExternalQuirePlugin<T extends QuirePluginOptions> =
	BaseQuirePlugin<T>;

export function quire<const T extends QuirePluginOptions>(
	// Safe: every QuirePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: QuirePluginOptions & T = {} as QuirePluginOptions & T,
): ExternalQuirePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'quire',
		schema: QuireSchema,
		options: options,
		hooks: options.hooks,
		endpoints: quireEndpointsNested,
		webhooks: {},
		oauthConfig: {
			providerName: 'Quire',
			authUrl: 'https://quire.io/oauth',
			tokenUrl: 'https://quire.io/oauth/token',
			scopes: [], // Quire configures scopes on the app in its developer console.
			requiresRegisteredRedirect: true,
		},
		refreshOnUnauthorized: true,
		authConfig: quireAuthConfig,
		endpointMeta: quireEndpointMeta,
		endpointSchemas: quireEndpointSchemas,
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
		keyBuilder: async (ctx: QuireKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (!ctx.keys) throw new AuthMissingError('quire', 'oauth_2');
			return getOAuthAccessToken(ctx, {
				plugin: 'quire',
				tokenUrl: 'https://quire.io/oauth/token',
			});
		},
	} satisfies InternalQuirePlugin;
}

export {
	createQuireOperation,
	getQuireInputSchema,
	getQuireOutputSchema,
	QUIRE_OPERATION_IDS,
} from './endpoints';
export type {
	QuireEndpointInputs,
	QuireEndpointOutputs,
	QuireJsonValue,
	QuireOperationId,
} from './endpoints/types';
export {
	QuireEndpointInputSchemas,
	QuireEndpointOutputSchemas,
} from './endpoints/types';
