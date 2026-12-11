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
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import {
	vivaengageEndpointMeta as generatedEndpointMeta,
	vivaengageEndpointSchemas,
	vivaengageEndpointsNested,
} from './endpoints/catalog';
import type {
	VivaEngageEndpointInputs,
	VivaEngageEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { VivaEngageSchema } from './schema';

export type VivaEngagePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Optional access token for short-lived runs by the default tenant. */
	key?: string;
	/**
	 * Use a trusted API proxy for the default tenant.
	 */
	baseUrl?: string;
	hooks?: InternalVivaEngagePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof vivaengageEndpointsNested>;
};

export const vivaengageAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type VivaEngageContext = CorsairPluginContext<
	typeof VivaEngageSchema,
	VivaEngagePluginOptions,
	undefined,
	typeof vivaengageAuthConfig
>;

export type VivaEngageKeyBuilderContext = KeyBuilderContext<
	VivaEngagePluginOptions,
	typeof vivaengageAuthConfig
>;

export type VivaEngageBoundEndpoints = BindEndpoints<
	typeof vivaengageEndpointsNested
>;

export type VivaEngageEndpoints = {
	[Id in keyof VivaEngageEndpointOutputs]: CorsairEndpoint<
		VivaEngageContext,
		VivaEngageEndpointInputs[Id],
		VivaEngageEndpointOutputs[Id]
	>;
};

export { vivaengageEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const vivaengageEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof vivaengageEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';

export type BaseVivaEngagePlugin<T extends VivaEngagePluginOptions> =
	CorsairPlugin<
		'vivaengage',
		typeof VivaEngageSchema,
		typeof vivaengageEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof vivaengageAuthConfig
	>;

export type InternalVivaEngagePlugin =
	BaseVivaEngagePlugin<VivaEngagePluginOptions>;

export type ExternalVivaEngagePlugin<T extends VivaEngagePluginOptions> =
	BaseVivaEngagePlugin<T>;

export function vivaengage<const T extends VivaEngagePluginOptions>(
	// Safe: every VivaEngagePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: VivaEngagePluginOptions & T = {} as VivaEngagePluginOptions &
		T,
): ExternalVivaEngagePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'vivaengage',
		schema: VivaEngageSchema,
		options: options,
		hooks: options.hooks,
		endpoints: vivaengageEndpointsNested,
		webhooks: {},
		authConfig: vivaengageAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl,
			scopes: ['offline_access', 'https://www.yammer.com/.default'],
		},
		endpointMeta: vivaengageEndpointMeta,
		endpointSchemas: vivaengageEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: VivaEngageKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, { plugin: 'vivaengage', tokenUrl });
			}
			if (ctx.authType === 'managed' && ctx.hub) {
				const managed = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'vivaengage',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			throw new AuthMissingError(
				'vivaengage',
				ctx.authType ?? 'oauth_2',
				ctx.authType ? undefined : 'Connect an OAuth account for this tenant.',
			);
		},
	} satisfies InternalVivaEngagePlugin;
}

export {
	createVivaEngageOperation,
	getVivaEngageInputSchema,
	getVivaEngageOutputSchema,
	VIVAENGAGE_OPERATION_IDS,
} from './endpoints';
export type {
	VivaEngageEndpointInputs,
	VivaEngageEndpointOutputs,
	VivaEngageJsonValue,
	VivaEngageOperationId,
} from './endpoints/types';
export {
	VivaEngageEndpointInputSchemas,
	VivaEngageEndpointOutputSchemas,
} from './endpoints/types';
