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
	buzzsproutEndpointMeta,
	buzzsproutEndpointSchemas,
	buzzsproutEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BuzzsproutSchema } from './schema';

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (!(error instanceof Error && /no dek found/i.test(error.message)))
			throw error;
	}
}

export const buzzsproutAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
export type BuzzsproutPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	hooks?: BuzzsproutPlugin<BuzzsproutPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof buzzsproutEndpoints>;
};

export type BuzzsproutContext = CorsairPluginContext<
	typeof BuzzsproutSchema,
	BuzzsproutPluginOptions,
	undefined,
	typeof buzzsproutAuthConfig
>;
export type BuzzsproutBoundEndpoints = BindEndpoints<
	typeof buzzsproutEndpoints
>;

export type BuzzsproutPlugin<T extends BuzzsproutPluginOptions> = CorsairPlugin<
	'buzzsprout',
	typeof BuzzsproutSchema,
	typeof buzzsproutEndpoints,
	{},
	T,
	'api_key',
	typeof buzzsproutAuthConfig
>;

export { buzzsproutEndpointSchemas };

export function buzzsprout<const T extends BuzzsproutPluginOptions>(
	incoming: BuzzsproutPluginOptions & T = {} as BuzzsproutPluginOptions & T,
): BuzzsproutPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'buzzsprout',
		authConfig: buzzsproutAuthConfig,
		oauthConfig: {
			providerName: 'Buzzsprout',
			authUrl: 'https://www.buzzsprout.com/oauth/authorize',
			tokenUrl: 'https://www.buzzsprout.com/oauth/token',
			scopes: ['api'],
			pkce: true,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		schema: BuzzsproutSchema,
		options,
		hooks: options.hooks,
		endpoints: buzzsproutEndpoints,
		webhooks: {},
		endpointMeta: buzzsproutEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof buzzsproutEndpoints
		>,
		endpointSchemas: buzzsproutEndpointSchemas,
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
			ctx: KeyBuilderContext<
				BuzzsproutPluginOptions,
				typeof buzzsproutAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('buzzsprout', 'managed');
				return resolveManagedAccessToken(ctx, 'buzzsprout');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('buzzsprout', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'buzzsprout',
					tokenUrl: 'https://www.buzzsprout.com/oauth/token',
					tokenAuthMethod: 'body',
				});
			}
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const token =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!token || /[^!-~]/.test(token))
				throw new AuthMissingError('buzzsprout', 'api_key');
			return 'Token token=' + token;
		},
	};
}

export {
	buzzsproutEndpointInputSchemas,
	buzzsproutEndpointOutputSchemas,
} from './endpoints/types';
