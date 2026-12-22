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
import { GoogleBusinessProfileSchema } from './schema';
import {
	createWebhookMatcher,
	pluginTenantWebhookMatcher,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	oauth_2: { account: ['pubsub_subscription'] },
	managed: { account: ['pubsub_subscription'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://oauth2.googleapis.com/token';
const defaultAuthType = 'oauth_2' as const;

export type GoogleBusinessProfilePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Override the Google OAuth scopes for a connection with narrower permissions. */
	scopes?: string[];
	hooks?: GoogleBusinessProfilePlugin<GoogleBusinessProfilePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
	pubsub?: import('./webhooks').PubSubResolver;
	pubsubSubscriptions?: readonly string[];
	webhookHooks?: GoogleBusinessProfilePlugin<GoogleBusinessProfilePluginOptions>['webhookHooks'];
};

export type GoogleBusinessProfileContext = CorsairPluginContext<
	typeof GoogleBusinessProfileSchema,
	GoogleBusinessProfilePluginOptions,
	undefined,
	typeof authConfig
>;
export type GoogleBusinessProfilePlugin<
	T extends GoogleBusinessProfilePluginOptions,
> = CorsairPlugin<
	'googlebusinessprofile',
	typeof GoogleBusinessProfileSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof authConfig
>;
export type GoogleBusinessProfileBoundEndpoints = BindEndpoints<
	typeof endpoints
>;
export type GoogleBusinessProfileBoundWebhooks = BindWebhooks<typeof webhooks>;

const endpointMeta = generatedMeta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;

export function googlebusinessprofile<
	const T extends GoogleBusinessProfilePluginOptions,
>(
	incoming: GoogleBusinessProfilePluginOptions &
		T = {} as GoogleBusinessProfilePluginOptions & T,
): GoogleBusinessProfilePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT: fallback, ...builtIn } = errorHandlers;
	const { DEFAULT: customFallback, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'googlebusinessprofile',
		authConfig,
		options,
		schema: GoogleBusinessProfileSchema,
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
		pluginWebhookMatcher: createWebhookMatcher(options.pubsubSubscriptions),
		pluginTenantWebhookMatcher,
		webhookHooks: options.webhookHooks,
		hooks: options.hooks,
		errorHandlers: {
			...builtIn,
			...custom,
			DEFAULT: customFallback ?? fallback,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				GoogleBusinessProfilePluginOptions,
				typeof authConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'googlebusinessprofile');
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, {
					plugin: 'googlebusinessprofile',
					tokenUrl,
				});
			throw new AuthMissingError('googlebusinessprofile', 'oauth_2');
		},
	} satisfies GoogleBusinessProfilePlugin<GoogleBusinessProfilePluginOptions>;
}

export type {
	GoogleBusinessProfileEndpointInputs,
	GoogleBusinessProfileEndpointOutputs,
} from './endpoints/types';
