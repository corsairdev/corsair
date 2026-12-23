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
import { credentials } from './credentials';
import {
	podbeanEndpointMeta,
	podbeanEndpointSchemas,
	podbeanEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PodbeanSchema } from './schema';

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

export const podbeanAuthConfig = {
	api_key: { account: ['client_id', 'podcast_id'] },
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
export type PodbeanPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	clientId?: string;
	podcastId?: string;
	hooks?: PodbeanPlugin<PodbeanPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof podbeanEndpoints>;
};

export type PodbeanContext = CorsairPluginContext<
	typeof PodbeanSchema,
	PodbeanPluginOptions,
	undefined,
	typeof podbeanAuthConfig
>;
export type PodbeanBoundEndpoints = BindEndpoints<typeof podbeanEndpoints>;

export type PodbeanPlugin<T extends PodbeanPluginOptions> = CorsairPlugin<
	'podbean',
	typeof PodbeanSchema,
	typeof podbeanEndpoints,
	{},
	T,
	'api_key',
	typeof podbeanAuthConfig
>;

export { podbeanEndpointSchemas };

export function podbean<const T extends PodbeanPluginOptions>(
	incoming: PodbeanPluginOptions & T = {} as PodbeanPluginOptions & T,
): PodbeanPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const access = credentials();
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'podbean',
		authConfig: podbeanAuthConfig,
		oauthConfig: {
			providerName: 'Podbean',
			authUrl: 'https://api.podbean.com/v1/dialog/oauth',
			tokenUrl: 'https://api.podbean.com/v1/oauth/token',
			scopes: [
				'podcast_read',
				'podcast_update',
				'episode_read',
				'episode_publish',
			],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
		},
		schema: PodbeanSchema,
		options,
		hooks: options.hooks,
		endpoints: podbeanEndpoints,
		webhooks: {},
		endpointMeta: podbeanEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof podbeanEndpoints
		>,
		endpointSchemas: podbeanEndpointSchemas,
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
			ctx: KeyBuilderContext<PodbeanPluginOptions, typeof podbeanAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('podbean', 'managed');
				return resolveManagedAccessToken(ctx, 'podbean');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('podbean', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'podbean',
					tokenUrl: 'https://api.podbean.com/v1/oauth/token',
					tokenAuthMethod: 'basic',
				});
			}
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const secret =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			const app =
				(await stored(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			const podcast =
				(await stored(() => ctx.keys?.get_podcast_id?.())) ??
				(fallback ? options.podcastId : undefined);
			if (!app || /[^!-~]|:/.test(app))
				throw new AuthMissingError('podbean', 'client_id');
			if (!secret || /[^!-~]/.test(secret))
				throw new AuthMissingError('podbean', 'api_key');
			const token = await access(app, secret, podcast ?? undefined);
			Object.assign(ctx, {
				_refreshAuth: () => access(app, secret, podcast ?? undefined, token),
				_forgetRejectedToken: () =>
					access(app, secret, podcast ?? undefined, token, true),
			});
			return token;
		},
	};
}

export {
	podbeanEndpointInputSchemas,
	podbeanEndpointOutputSchemas,
} from './endpoints/types';
