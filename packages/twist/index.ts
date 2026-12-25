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

import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { TwistSchema } from './schema';

const secret = {};
export const twistAuthConfig = {
	api_key: secret,
	oauth_2: secret,
	managed: secret,
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://twist.com/oauth/access_token';
export type TwistPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;

	hooks?: TwistPlugin<TwistPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TwistContext = CorsairPluginContext<
	typeof TwistSchema,
	TwistPluginOptions,
	undefined,
	typeof twistAuthConfig
>;
export type TwistBoundEndpoints = BindEndpoints<typeof endpoints>;

export type TwistPlugin<T extends TwistPluginOptions> = CorsairPlugin<
	'twist',
	typeof TwistSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof twistAuthConfig
>;

export { endpointSchemas as twistEndpointSchemas };

export function twist<const T extends TwistPluginOptions>(
	incoming: TwistPluginOptions & T = {} as TwistPluginOptions & T,
): TwistPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'twist',
		authConfig: twistAuthConfig,
		oauthConfig: {
			providerName: 'Twist',
			authUrl: 'https://twist.com/oauth/authorize',
			tokenUrl,
			scopes: [
				'user:write,workspaces:write,channels:remove,threads:remove,comments:remove,groups:remove,messages:remove,reactions:remove,attachments:write,notifications:write,search:read',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: TwistSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,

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
			ctx: KeyBuilderContext<TwistPluginOptions, typeof twistAuthConfig>,
			_source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			async function stored(
				get: () => Promise<string | null | undefined> | undefined,
			) {
				try {
					return await get();
				} catch (e) {
					if (!(e instanceof Error && /no dek found/i.test(e.message))) throw e;
				}
			}
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('twist', 'managed');
				return resolveManagedAccessToken(ctx, 'twist');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('twist', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'twist',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('twist', 'api_key');
			return key;
		},
	};
}
export {
	twistEndpointInputSchemas,
	twistEndpointOutputSchemas,
} from './endpoints/types';
