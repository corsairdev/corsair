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
import { GooglePlaySchema } from './schema';
import {
	pluginTenantWebhookMatcher,
	pluginWebhookMatcher,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	oauth_2: { account: ['pubsub_subscription'] },
	managed: { account: ['pubsub_subscription'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://oauth2.googleapis.com/token';
const defaultAuthType = 'oauth_2' as const;

export type GooglePlayPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Override the Google OAuth scopes for a connection with narrower permissions. */
	scopes?: string[];
	hooks?: GooglePlayPlugin<GooglePlayPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
	pubsub?: import('./webhooks').PubSubResolver;
	webhookHooks?: GooglePlayPlugin<GooglePlayPluginOptions>['webhookHooks'];
};

export type GooglePlayContext = CorsairPluginContext<
	typeof GooglePlaySchema,
	GooglePlayPluginOptions,
	undefined,
	typeof authConfig
>;
export type GooglePlayPlugin<T extends GooglePlayPluginOptions> = CorsairPlugin<
	'googleplay',
	typeof GooglePlaySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof authConfig
>;
export type GooglePlayBoundEndpoints = BindEndpoints<typeof endpoints>;
export type GooglePlayBoundWebhooks = BindWebhooks<typeof webhooks>;

const endpointMeta = generatedMeta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;

export function googleplay<const T extends GooglePlayPluginOptions>(
	incoming: GooglePlayPluginOptions & T = {} as GooglePlayPluginOptions & T,
): GooglePlayPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT: fallback, ...builtIn } = errorHandlers;
	const { DEFAULT: customFallback, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'googleplay',
		authConfig,
		options,
		schema: GooglePlaySchema,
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
		webhookSchemas,
		pluginWebhookMatcher,
		pluginTenantWebhookMatcher,
		webhookHooks: options.webhookHooks,
		hooks: options.hooks,
		errorHandlers: {
			...builtIn,
			...custom,
			DEFAULT: customFallback ?? fallback,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<GooglePlayPluginOptions, typeof authConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'googleplay');
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, { plugin: 'googleplay', tokenUrl });
			throw new AuthMissingError('googleplay', 'oauth_2');
		},
	} satisfies GooglePlayPlugin<GooglePlayPluginOptions>;
}

export type {
	GooglePlayEndpointInputs,
	GooglePlayEndpointOutputs,
} from './endpoints/types';
