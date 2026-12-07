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
import { GoogleAdSenseSchema } from './schema';

const webhooks = {} as const;

const authConfig = {
	oauth_2: { account: ['tenant_external_id'] },
	managed: { account: ['tenant_external_id'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://oauth2.googleapis.com/token';
const defaultAuthType = 'oauth_2' as const;

export type GoogleAdSensePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Override the Google OAuth scopes for a connection with narrower permissions. */
	scopes?: string[];
	hooks?: GoogleAdSensePlugin<GoogleAdSensePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GoogleAdSenseContext = CorsairPluginContext<
	typeof GoogleAdSenseSchema,
	GoogleAdSensePluginOptions,
	undefined,
	typeof authConfig
>;
export type GoogleAdSensePlugin<T extends GoogleAdSensePluginOptions> =
	CorsairPlugin<
		'googleadsense',
		typeof GoogleAdSenseSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof defaultAuthType,
		typeof authConfig
	>;
export type GoogleAdSenseBoundEndpoints = BindEndpoints<typeof endpoints>;
export type GoogleAdSenseBoundWebhooks = BindWebhooks<typeof webhooks>;

const endpointMeta = generatedMeta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;

export function googleadsense<const T extends GoogleAdSensePluginOptions>(
	incoming: GoogleAdSensePluginOptions & T = {} as GoogleAdSensePluginOptions &
		T,
): GoogleAdSensePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT: fallback, ...builtIn } = errorHandlers;
	const { DEFAULT: customFallback, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'googleadsense',
		authConfig,
		options,
		schema: GoogleAdSenseSchema,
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
			ctx: KeyBuilderContext<GoogleAdSensePluginOptions, typeof authConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'googleadsense');
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, { plugin: 'googleadsense', tokenUrl });
			throw new AuthMissingError('googleadsense', 'oauth_2');
		},
	} satisfies GoogleAdSensePlugin<GoogleAdSensePluginOptions>;
}

export type {
	GoogleAdSenseEndpointInputs,
	GoogleAdSenseEndpointOutputs,
} from './endpoints/types';
