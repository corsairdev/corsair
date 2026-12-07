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
import { GoogleTagManagerSchema } from './schema';

const webhooks = {} as const;

const authConfig = {
	oauth_2: { account: ['tenant_external_id'] },
	managed: { account: ['tenant_external_id'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://oauth2.googleapis.com/token';
const defaultAuthType = 'oauth_2' as const;

export type GoogleTagManagerPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Override the Google OAuth scopes for a connection with narrower permissions. */
	scopes?: string[];
	hooks?: GoogleTagManagerPlugin<GoogleTagManagerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GoogleTagManagerContext = CorsairPluginContext<
	typeof GoogleTagManagerSchema,
	GoogleTagManagerPluginOptions,
	undefined,
	typeof authConfig
>;
export type GoogleTagManagerPlugin<T extends GoogleTagManagerPluginOptions> =
	CorsairPlugin<
		'googletagmanager',
		typeof GoogleTagManagerSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof defaultAuthType,
		typeof authConfig
	>;
export type GoogleTagManagerBoundEndpoints = BindEndpoints<typeof endpoints>;
export type GoogleTagManagerBoundWebhooks = BindWebhooks<typeof webhooks>;

const endpointMeta = generatedMeta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;

export function googletagmanager<const T extends GoogleTagManagerPluginOptions>(
	incoming: GoogleTagManagerPluginOptions &
		T = {} as GoogleTagManagerPluginOptions & T,
): GoogleTagManagerPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT: fallback, ...builtIn } = errorHandlers;
	const { DEFAULT: customFallback, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'googletagmanager',
		authConfig,
		options,
		schema: GoogleTagManagerSchema,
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
			ctx: KeyBuilderContext<GoogleTagManagerPluginOptions, typeof authConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'googletagmanager');
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, {
					plugin: 'googletagmanager',
					tokenUrl,
				});
			throw new AuthMissingError('googletagmanager', 'oauth_2');
		},
	} satisfies GoogleTagManagerPlugin<GoogleTagManagerPluginOptions>;
}

export type {
	GoogleTagManagerEndpointInputs,
	GoogleTagManagerEndpointOutputs,
} from './endpoints/types';
