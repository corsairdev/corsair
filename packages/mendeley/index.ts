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
	mendeleyEndpointMeta,
	mendeleyEndpointSchemas,
	mendeleyEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MendeleySchema } from './schema';

const tokenUrl = 'https://api.mendeley.com/oauth/token';
export const mendeleyAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
export type MendeleyPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	hooks?: MendeleyPlugin<MendeleyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mendeleyEndpoints>;
};

export type MendeleyContext = CorsairPluginContext<
	typeof MendeleySchema,
	MendeleyPluginOptions,
	undefined,
	typeof mendeleyAuthConfig
>;
export type MendeleyBoundEndpoints = BindEndpoints<typeof mendeleyEndpoints>;

export type MendeleyPlugin<T extends MendeleyPluginOptions> = CorsairPlugin<
	'mendeley',
	typeof MendeleySchema,
	typeof mendeleyEndpoints,
	{},
	T,
	'oauth_2',
	typeof mendeleyAuthConfig
>;

export { mendeleyEndpointSchemas };

export function mendeley<const T extends MendeleyPluginOptions>(
	// Plugin options are optional even when TypeScript infers a narrower literal subtype.
	incoming: MendeleyPluginOptions & T = {} as MendeleyPluginOptions & T,
): MendeleyPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mendeley',
		authConfig: mendeleyAuthConfig,
		oauthConfig: {
			providerName: 'Mendeley',
			authUrl: 'https://api.mendeley.com/oauth/authorize',
			tokenUrl: 'https://api.mendeley.com/oauth/token',
			scopes: ['all'],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: false,
		},
		schema: MendeleySchema,
		options,
		hooks: options.hooks,
		endpoints: mendeleyEndpoints,
		webhooks: {},
		endpointMeta: mendeleyEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof mendeleyEndpoints
		>,
		endpointSchemas: mendeleyEndpointSchemas,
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
			ctx: KeyBuilderContext<MendeleyPluginOptions, typeof mendeleyAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('mendeley', 'managed');
				return resolveManagedAccessToken(ctx, 'mendeley');
			}
			if (ctx.authType !== 'oauth_2' || !ctx.keys)
				throw new AuthMissingError('mendeley', 'oauth_2');
			const { redirect_url } = await ctx.keys.get_integration_credentials();
			return getOAuthAccessToken(ctx, {
				plugin: 'mendeley',
				tokenUrl,
				tokenAuthMethod: 'basic',
				...(redirect_url
					? { extraParams: { redirect_uri: redirect_url } }
					: {}),
			});
		},
	};
}

export {
	mendeleyEndpointInputSchemas,
	mendeleyEndpointOutputSchemas,
} from './endpoints/types';
