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
import { GoogleDriveActivitySchema } from './schema';

const webhooks = {} as const;

const authConfig = {
	oauth_2: { account: ['tenant_external_id'] },
	managed: { account: ['tenant_external_id'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://oauth2.googleapis.com/token';
const defaultAuthType = 'oauth_2' as const;

export type GoogleDriveActivityPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Override the Google OAuth scopes for a connection with narrower permissions. */
	scopes?: string[];
	hooks?: GoogleDriveActivityPlugin<GoogleDriveActivityPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GoogleDriveActivityContext = CorsairPluginContext<
	typeof GoogleDriveActivitySchema,
	GoogleDriveActivityPluginOptions,
	undefined,
	typeof authConfig
>;
export type GoogleDriveActivityPlugin<
	T extends GoogleDriveActivityPluginOptions,
> = CorsairPlugin<
	'googledriveactivity',
	typeof GoogleDriveActivitySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof authConfig
>;
export type GoogleDriveActivityBoundEndpoints = BindEndpoints<typeof endpoints>;
export type GoogleDriveActivityBoundWebhooks = BindWebhooks<typeof webhooks>;

const endpointMeta = generatedMeta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;

export function googledriveactivity<
	const T extends GoogleDriveActivityPluginOptions,
>(
	incoming: GoogleDriveActivityPluginOptions &
		T = {} as GoogleDriveActivityPluginOptions & T,
): GoogleDriveActivityPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT: fallback, ...builtIn } = errorHandlers;
	const { DEFAULT: customFallback, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'googledriveactivity',
		authConfig,
		options,
		schema: GoogleDriveActivitySchema,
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
				GoogleDriveActivityPluginOptions,
				typeof authConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'googledriveactivity');
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, {
					plugin: 'googledriveactivity',
					tokenUrl,
				});
			throw new AuthMissingError('googledriveactivity', 'oauth_2');
		},
	} satisfies GoogleDriveActivityPlugin<GoogleDriveActivityPluginOptions>;
}

export type {
	GoogleDriveActivityEndpointInputs,
	GoogleDriveActivityEndpointOutputs,
} from './endpoints/types';
