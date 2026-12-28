import type {
	AuthTypes,
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import {
	AuthMissingError,
	getOAuthAccessToken,
	OAuthRefreshError,
} from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import {
	digitalOceanEndpointSchemas,
	digitalOceanEndpointsNested,
	digitalOceanEndpointMeta as generatedDigitalOceanEndpointMeta,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DigitalOceanSchema } from './schema';

export const digitalOceanEndpointMeta =
	// Generated meta keys are validated against the nested endpoint tree at compile time.
	generatedDigitalOceanEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof digitalOceanEndpointsNested
	>;

export type DigitalOceanPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** A personal access token (`api_key` only: it never stands in for a sign-in). */
	key?: string;
	hooks?: InternalDigitalOceanPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof digitalOceanEndpointsNested>;
};

export type DigitalOceanContext = CorsairPluginContext<
	typeof DigitalOceanSchema,
	DigitalOceanPluginOptions
>;

export type DigitalOceanKeyBuilderContext =
	KeyBuilderContext<DigitalOceanPluginOptions>;

export type DigitalOceanBoundEndpoints = BindEndpoints<
	typeof digitalOceanEndpointsNested
>;

export type DigitalOceanEndpoints = typeof digitalOceanEndpointsNested;

const defaultAuthType: AuthTypes = 'api_key' as const;

export const digitalOceanAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

const DIGITALOCEAN_TOKEN_URL = 'https://cloud.digitalocean.com/v1/oauth/token';

/** Runs a token lookup, reporting an account or a grant that is gone as one to connect again. */
async function signedIn(
	authType: 'oauth_2' | 'managed',
	tenantId: string,
	lookup: () => Promise<string>,
): Promise<string> {
	try {
		return await lookup();
	} catch (error) {
		// The account has no encryption key until someone connects it.
		if (error instanceof Error && /no dek found/i.test(error.message))
			throw new AuthMissingError('digitalocean', authType);
		// DigitalOcean answers a used, expired or revoked refresh token with 401
		// `invalid_request`, where other providers say `invalid_grant`.
		if (
			error instanceof OAuthRefreshError &&
			error.status === 401 &&
			error.errorCode === 'invalid_request'
		)
			throw new AuthMissingError('digitalocean', authType, undefined, {
				connectUrl: null,
				tenantId,
				reason: 'revoked',
			});
		throw error;
	}
}

export type BaseDigitalOceanPlugin<T extends DigitalOceanPluginOptions> =
	CorsairPlugin<
		'digitalocean',
		typeof DigitalOceanSchema,
		typeof digitalOceanEndpointsNested,
		{},
		T,
		typeof defaultAuthType
	>;

export type InternalDigitalOceanPlugin =
	BaseDigitalOceanPlugin<DigitalOceanPluginOptions>;

export type ExternalDigitalOceanPlugin<T extends DigitalOceanPluginOptions> =
	BaseDigitalOceanPlugin<T>;

export function digitalocean<const T extends DigitalOceanPluginOptions>(
	incomingOptions: DigitalOceanPluginOptions &
		T = {} as DigitalOceanPluginOptions & T,
): ExternalDigitalOceanPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'digitalocean',
		schema: DigitalOceanSchema,
		options,
		authConfig: digitalOceanAuthConfig,
		oauthConfig: {
			providerName: 'DigitalOcean',
			authUrl: 'https://cloud.digitalocean.com/v1/oauth/authorize',
			tokenUrl: DIGITALOCEAN_TOKEN_URL,
			// Read and write access to everything the person's team role allows.
			scopes: ['read', 'write'],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		hooks: options.hooks,
		endpoints: digitalOceanEndpointsNested,
		webhooks: {},
		endpointMeta: digitalOceanEndpointMeta,
		endpointSchemas: digitalOceanEndpointSchemas,
		pluginWebhookMatcher: undefined,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: DigitalOceanKeyBuilderContext, source) => {
			if (
				options.authType !== 'api_key' ||
				ctx.authType === 'oauth_2' ||
				ctx.authType === 'managed'
			) {
				// A sign-in never falls back to a personal access token.
				const authType =
					options.authType === 'managed' || ctx.authType === 'managed'
						? 'managed'
						: 'oauth_2';
				if (
					source !== 'endpoint' ||
					(ctx.authType !== 'oauth_2' && ctx.authType !== 'managed') ||
					ctx.authType !== options.authType ||
					!ctx.keys
				)
					throw new AuthMissingError('digitalocean', authType);
				const token = await signedIn(authType, ctx.tenantId, () =>
					ctx.authType === 'managed'
						? resolveManagedAccessToken(ctx, 'digitalocean')
						: getOAuthAccessToken(ctx, {
								plugin: 'digitalocean',
								tokenUrl: DIGITALOCEAN_TOKEN_URL,
								tokenAuthMethod: 'body',
							}),
				);
				// Core and the endpoints call this to renew a token after a 401.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew)
					target._refreshAuth = () => signedIn(authType, ctx.tenantId, renew);
				return token;
			}

			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (!res) {
					console.error(
						'[DIGITALOCEAN] API key missing — connect DigitalOcean or pass key in plugin options.',
					);
					throw new AuthMissingError('digitalocean', 'api_key');
				}
				return res;
			}

			console.error(
				'[DIGITALOCEAN] Authentication required for DigitalOcean API requests.',
			);
			throw new AuthMissingError('digitalocean', 'api_key');
		},
	} satisfies InternalDigitalOceanPlugin;
}

export type {
	DigitalOceanEndpointInputs,
	DigitalOceanEndpointOutputs,
} from './endpoints/types';

export { digitalOceanEndpointsNested, digitalOceanEndpointSchemas };
