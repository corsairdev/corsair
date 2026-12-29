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
import { GoogleChatSchema } from './schema';
import {
	pluginTenantWebhookMatcher,
	pluginWebhookMatcher,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	oauth_2: { account: ['events_subscription'] },
	managed: { account: ['events_subscription'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://oauth2.googleapis.com/token';
const defaultAuthType = 'oauth_2' as const;

export type GoogleChatPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Override the Google OAuth scopes for a connection with narrower permissions. */
	scopes?: string[];
	hooks?: GoogleChatPlugin<GoogleChatPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
	pubsub?: import('./webhooks').EventsSubscriptionResolver;
	webhookHooks?: GoogleChatPlugin<GoogleChatPluginOptions>['webhookHooks'];
};

export type GoogleChatContext = CorsairPluginContext<
	typeof GoogleChatSchema,
	GoogleChatPluginOptions,
	undefined,
	typeof authConfig
>;
export type GoogleChatPlugin<T extends GoogleChatPluginOptions> = CorsairPlugin<
	'googlechat',
	typeof GoogleChatSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof authConfig
>;
export type GoogleChatBoundEndpoints = BindEndpoints<typeof endpoints>;
export type GoogleChatBoundWebhooks = BindWebhooks<typeof webhooks>;

const endpointMeta = generatedMeta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;

export function googlechat<const T extends GoogleChatPluginOptions>(
	incoming: GoogleChatPluginOptions & T = {} as GoogleChatPluginOptions & T,
): GoogleChatPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT: fallback, ...builtIn } = errorHandlers;
	const { DEFAULT: customFallback, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'googlechat',
		authConfig,
		options,
		schema: GoogleChatSchema,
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
			ctx: KeyBuilderContext<GoogleChatPluginOptions, typeof authConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'googlechat');
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, { plugin: 'googlechat', tokenUrl });
			throw new AuthMissingError('googlechat', 'oauth_2');
		},
	} satisfies GoogleChatPlugin<GoogleChatPluginOptions>;
}

export type {
	GoogleChatEndpointInputs,
	GoogleChatEndpointOutputs,
} from './endpoints/types';
