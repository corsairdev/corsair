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
import { GoogleMerchantCenterSchema } from './schema';

const webhooks = {} as const;

const authConfig = {
	oauth_2: { account: ['tenant_external_id'] },
	managed: { account: ['tenant_external_id'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://oauth2.googleapis.com/token';
const defaultAuthType = 'oauth_2' as const;

export type GoogleMerchantCenterPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Override the Google OAuth scopes for a connection with narrower permissions. */
	scopes?: string[];
	hooks?: GoogleMerchantCenterPlugin<GoogleMerchantCenterPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GoogleMerchantCenterContext = CorsairPluginContext<
	typeof GoogleMerchantCenterSchema,
	GoogleMerchantCenterPluginOptions,
	undefined,
	typeof authConfig
>;
export type GoogleMerchantCenterPlugin<
	T extends GoogleMerchantCenterPluginOptions,
> = CorsairPlugin<
	'googlemerchantcenter',
	typeof GoogleMerchantCenterSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof authConfig
>;
export type GoogleMerchantCenterBoundEndpoints = BindEndpoints<
	typeof endpoints
>;
export type GoogleMerchantCenterBoundWebhooks = BindWebhooks<typeof webhooks>;

const endpointMeta = generatedMeta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;

export function googlemerchantcenter<
	const T extends GoogleMerchantCenterPluginOptions,
>(
	incoming: GoogleMerchantCenterPluginOptions &
		T = {} as GoogleMerchantCenterPluginOptions & T,
): GoogleMerchantCenterPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT: fallback, ...builtIn } = errorHandlers;
	const { DEFAULT: customFallback, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'googlemerchantcenter',
		authConfig,
		options,
		schema: GoogleMerchantCenterSchema,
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
				GoogleMerchantCenterPluginOptions,
				typeof authConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'googlemerchantcenter');
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, {
					plugin: 'googlemerchantcenter',
					tokenUrl,
				});
			throw new AuthMissingError('googlemerchantcenter', 'oauth_2');
		},
	} satisfies GoogleMerchantCenterPlugin<GoogleMerchantCenterPluginOptions>;
}

export type {
	GoogleMerchantCenterEndpointInputs,
	GoogleMerchantCenterEndpointOutputs,
} from './endpoints/types';
