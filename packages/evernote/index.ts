import { localGrant } from './auth';

export { exchangeEvernoteCode } from './auth';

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
	evernoteEndpointMeta,
	evernoteEndpointSchemas,
	evernoteEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { EvernoteSchema } from './schema';

export const evernoteAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
export type EvernotePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	hooks?: EvernotePlugin<EvernotePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof evernoteEndpoints>;
};

export type EvernoteContext = CorsairPluginContext<
	typeof EvernoteSchema,
	EvernotePluginOptions,
	undefined,
	typeof evernoteAuthConfig
>;
export type EvernoteBoundEndpoints = BindEndpoints<typeof evernoteEndpoints>;

export type EvernotePlugin<T extends EvernotePluginOptions> = CorsairPlugin<
	'evernote',
	typeof EvernoteSchema,
	typeof evernoteEndpoints,
	{},
	T,
	'oauth_2',
	typeof evernoteAuthConfig
>;

export { evernoteEndpointSchemas };

export function evernote<const T extends EvernotePluginOptions>(
	incoming: EvernotePluginOptions & T = {} as EvernotePluginOptions & T,
): EvernotePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'evernote',
		authConfig: evernoteAuthConfig,
		oauthConfig: {
			providerName: 'Evernote',
			authUrl: 'https://accounts.evernote.com/auth/authorize',
			tokenUrl: 'https://accounts.evernote.com/auth/token',
			revokeUrl: 'https://accounts.evernote.com/auth/revoke',
			scopes: ['read', 'create', 'write', 'delete'],
			pkce: true,
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
			authParams: { resource: 'https://mcp.evernote.com' },
		},
		schema: EvernoteSchema,
		options,
		hooks: options.hooks,
		endpoints: evernoteEndpoints,
		webhooks: {},
		endpointMeta: evernoteEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof evernoteEndpoints
		>,
		endpointSchemas: evernoteEndpointSchemas,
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
			ctx: KeyBuilderContext<EvernotePluginOptions, typeof evernoteAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';

			if (ctx.authType === 'managed' && ctx.keys)
				return resolveManagedAccessToken(ctx, 'evernote');
			if (
				options.authType === 'managed' ||
				ctx.authType !== 'oauth_2' ||
				!ctx.keys
			)
				throw new AuthMissingError('evernote', 'oauth_2');
			const { client_id } = await ctx.keys.get_integration_credentials();
			if (!client_id && ctx.hub)
				return getOAuthAccessToken(ctx, {
					plugin: 'evernote',
					tokenUrl: 'https://accounts.evernote.com/auth/token',
				});
			if (!client_id) throw new AuthMissingError('evernote', 'client_id');
			return localGrant(ctx.keys, client_id, ctx);
		},
	};
}
export {
	evernoteEndpointInputSchemas,
	evernoteEndpointOutputSchemas,
} from './endpoints/types';
