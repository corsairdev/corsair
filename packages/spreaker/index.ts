import type {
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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';

import {
	spreakerEndpointMeta,
	spreakerEndpointSchemas,
	spreakerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SpreakerSchema } from './schema';

const tokenUrl = 'https://api.spreaker.com/oauth2/token';
export const spreakerAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
export type SpreakerPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	hooks?: SpreakerPlugin<SpreakerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof spreakerEndpoints>;
};

export type SpreakerContext = CorsairPluginContext<
	typeof SpreakerSchema,
	SpreakerPluginOptions,
	undefined,
	typeof spreakerAuthConfig
>;
export type SpreakerBoundEndpoints = BindEndpoints<typeof spreakerEndpoints>;

export type SpreakerPlugin<T extends SpreakerPluginOptions> = CorsairPlugin<
	'spreaker',
	typeof SpreakerSchema,
	typeof spreakerEndpoints,
	{},
	T,
	'oauth_2',
	typeof spreakerAuthConfig
>;

export { spreakerEndpointSchemas };

export function spreaker<const T extends SpreakerPluginOptions>(
	// Plugin options are optional even when TypeScript infers a narrower literal subtype.
	incoming: SpreakerPluginOptions & T = {} as SpreakerPluginOptions & T,
): SpreakerPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'spreaker',
		authConfig: spreakerAuthConfig,
		oauthConfig: {
			providerName: 'Spreaker',
			authUrl: 'https://www.spreaker.com/oauth2/authorize',
			tokenUrl: 'https://api.spreaker.com/oauth2/token',
			scopes: ['basic'],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: false,
		},
		schema: SpreakerSchema,
		options,
		hooks: options.hooks,
		endpoints: spreakerEndpoints,
		webhooks: {},
		endpointMeta: spreakerEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof spreakerEndpoints
		>,
		endpointSchemas: spreakerEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<SpreakerPluginOptions, typeof spreakerAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('spreaker', 'managed');
				return resolveManagedAccessToken(ctx, 'spreaker');
			}
			if (ctx.authType !== 'oauth_2' || !ctx.keys)
				throw new AuthMissingError('spreaker', 'oauth_2');
			return getOAuthAccessToken(ctx, {
				plugin: 'spreaker',
				tokenUrl,
				tokenAuthMethod: 'body',
			});
		},
	};
}

export {
	spreakerEndpointInputSchemas,
	spreakerEndpointOutputSchemas,
} from './endpoints/types';
