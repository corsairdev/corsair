import type {
	BindEndpoints,
	BindWebhooks,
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
import { endpoints, endpointMeta as generatedMeta } from './endpoints';
import { discovery } from './endpoints/discovery';
import { endpointSchemas } from './endpoints/schemas';
import { errorHandlers } from './error-handlers';
import { GoogleAppsScriptSchema } from './schema';

const webhooks = {} as const;

const authConfig = {
	oauth_2: { account: ['tenant_external_id'] },
	managed: { account: ['tenant_external_id'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://oauth2.googleapis.com/token';
const defaultAuthType = 'oauth_2' as const;

export type GoogleAppsScriptPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Override the Google OAuth scopes for a connection with narrower permissions. */
	scopes?: string[];
	hooks?: GoogleAppsScriptPlugin<GoogleAppsScriptPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GoogleAppsScriptContext = CorsairPluginContext<
	typeof GoogleAppsScriptSchema,
	GoogleAppsScriptPluginOptions,
	undefined,
	typeof authConfig
>;
export type GoogleAppsScriptPlugin<T extends GoogleAppsScriptPluginOptions> =
	CorsairPlugin<
		'googleappsscript',
		typeof GoogleAppsScriptSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof defaultAuthType,
		typeof authConfig
	>;
export type GoogleAppsScriptBoundEndpoints = BindEndpoints<typeof endpoints>;
export type GoogleAppsScriptBoundWebhooks = BindWebhooks<typeof webhooks>;

const endpointMeta = generatedMeta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;

export function googleappsscript<const T extends GoogleAppsScriptPluginOptions>(
	incoming: GoogleAppsScriptPluginOptions &
		T = {} as GoogleAppsScriptPluginOptions & T,
): GoogleAppsScriptPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT: fallback, ...builtIn } = errorHandlers;
	const { DEFAULT: customFallback, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'googleappsscript',
		authConfig,
		options,
		schema: GoogleAppsScriptSchema,
		oauthConfig: {
			providerName: 'Google',
			authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
			tokenUrl,
			scopes: options.scopes ?? discovery.scopes,
			authParams: { access_type: 'offline', prompt: 'consent' },
		},
		endpoints,
		endpointMeta,
		endpointSchemas,
		webhooks,

		hooks: options.hooks,
		errorHandlers: {
			...builtIn,
			...custom,
			DEFAULT: customFallback ?? fallback,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<GoogleAppsScriptPluginOptions, typeof authConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'googleappsscript');
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, {
					plugin: 'googleappsscript',
					tokenUrl,
				});
			throw new AuthMissingError('googleappsscript', 'oauth_2');
		},
	} satisfies GoogleAppsScriptPlugin<GoogleAppsScriptPluginOptions>;
}

export type {
	GoogleAppsScriptEndpointInputs,
	GoogleAppsScriptEndpointOutputs,
} from './endpoints/types';
