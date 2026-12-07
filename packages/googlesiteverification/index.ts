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
import { GoogleSiteVerificationSchema } from './schema';

const webhooks = {} as const;

const authConfig = {
	oauth_2: { account: ['tenant_external_id'] },
	managed: { account: ['tenant_external_id'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://oauth2.googleapis.com/token';
const defaultAuthType = 'oauth_2' as const;

export type GoogleSiteVerificationPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Override the Google OAuth scopes for a connection with narrower permissions. */
	scopes?: string[];
	hooks?: GoogleSiteVerificationPlugin<GoogleSiteVerificationPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GoogleSiteVerificationContext = CorsairPluginContext<
	typeof GoogleSiteVerificationSchema,
	GoogleSiteVerificationPluginOptions,
	undefined,
	typeof authConfig
>;
export type GoogleSiteVerificationPlugin<
	T extends GoogleSiteVerificationPluginOptions,
> = CorsairPlugin<
	'googlesiteverification',
	typeof GoogleSiteVerificationSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof authConfig
>;
export type GoogleSiteVerificationBoundEndpoints = BindEndpoints<
	typeof endpoints
>;
export type GoogleSiteVerificationBoundWebhooks = BindWebhooks<typeof webhooks>;

const endpointMeta = generatedMeta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;

export function googlesiteverification<
	const T extends GoogleSiteVerificationPluginOptions,
>(
	incoming: GoogleSiteVerificationPluginOptions &
		T = {} as GoogleSiteVerificationPluginOptions & T,
): GoogleSiteVerificationPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT: fallback, ...builtIn } = errorHandlers;
	const { DEFAULT: customFallback, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'googlesiteverification',
		authConfig,
		options,
		schema: GoogleSiteVerificationSchema,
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
			ctx: KeyBuilderContext<
				GoogleSiteVerificationPluginOptions,
				typeof authConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'googlesiteverification');
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, {
					plugin: 'googlesiteverification',
					tokenUrl,
				});
			throw new AuthMissingError('googlesiteverification', 'oauth_2');
		},
	} satisfies GoogleSiteVerificationPlugin<GoogleSiteVerificationPluginOptions>;
}

export type {
	GoogleSiteVerificationEndpointInputs,
	GoogleSiteVerificationEndpointOutputs,
} from './endpoints/types';
