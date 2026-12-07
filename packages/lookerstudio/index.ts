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
import { LookerStudioSchema } from './schema';

const webhooks = {} as const;

const authConfig = {
	oauth_2: { account: ['tenant_external_id'] },
	managed: { account: ['tenant_external_id'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://oauth2.googleapis.com/token';
const defaultAuthType = 'oauth_2' as const;

export type LookerStudioPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Override the Google OAuth scopes for a connection with narrower permissions. */
	scopes?: string[];
	hooks?: LookerStudioPlugin<LookerStudioPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type LookerStudioContext = CorsairPluginContext<
	typeof LookerStudioSchema,
	LookerStudioPluginOptions,
	undefined,
	typeof authConfig
>;
export type LookerStudioPlugin<T extends LookerStudioPluginOptions> =
	CorsairPlugin<
		'lookerstudio',
		typeof LookerStudioSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof defaultAuthType,
		typeof authConfig
	>;
export type LookerStudioBoundEndpoints = BindEndpoints<typeof endpoints>;
export type LookerStudioBoundWebhooks = BindWebhooks<typeof webhooks>;

const endpointMeta = generatedMeta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;

export function lookerstudio<const T extends LookerStudioPluginOptions>(
	incoming: LookerStudioPluginOptions & T = {} as LookerStudioPluginOptions & T,
): LookerStudioPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT: fallback, ...builtIn } = errorHandlers;
	const { DEFAULT: customFallback, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'lookerstudio',
		authConfig,
		options,
		schema: LookerStudioSchema,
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
			ctx: KeyBuilderContext<LookerStudioPluginOptions, typeof authConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'lookerstudio');
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, { plugin: 'lookerstudio', tokenUrl });
			throw new AuthMissingError('lookerstudio', 'oauth_2');
		},
	} satisfies LookerStudioPlugin<LookerStudioPluginOptions>;
}

export type {
	LookerStudioEndpointInputs,
	LookerStudioEndpointOutputs,
} from './endpoints/types';
