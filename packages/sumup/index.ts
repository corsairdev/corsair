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

import { endpointMeta, endpointSchemas, endpoints } from './endpoints/index';
import { errorHandlers } from './error-handlers';
import { SumUpSchema as schema } from './schema';

// Keep the public schema structural. The package validator requires this
// directory import, which NodeNext consumers cannot resolve in declarations.
const SumUpSchema = schema;
const secret = {};
export const sumupAuthConfig = {
	api_key: secret,
	oauth_2: secret,
	managed: secret,
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://api.sumup.com/token';
export type SumUpPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	scopes?: string[];

	hooks?: SumUpPlugin<SumUpPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SumUpContext = CorsairPluginContext<
	typeof SumUpSchema,
	SumUpPluginOptions,
	undefined,
	typeof sumupAuthConfig
>;
export type SumUpBoundEndpoints = BindEndpoints<typeof endpoints>;

export type SumUpPlugin<T extends SumUpPluginOptions> = CorsairPlugin<
	'sumup',
	typeof SumUpSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof sumupAuthConfig
>;

export { endpointSchemas as sumupEndpointSchemas };

export function sumup<const T extends SumUpPluginOptions>(
	incoming: SumUpPluginOptions & T = {} as SumUpPluginOptions & T,
): SumUpPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sumup',
		authConfig: sumupAuthConfig,
		oauthConfig: {
			providerName: 'SumUp',
			authUrl: 'https://api.sumup.com/authorize',
			tokenUrl,
			scopes: options.scopes ?? [
				'transactions.history',
				'user.profile_readonly',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: SumUpSchema,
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
			ctx: KeyBuilderContext<SumUpPluginOptions, typeof sumupAuthConfig>,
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
					throw new AuthMissingError('sumup', 'managed');
				return resolveManagedAccessToken(ctx, 'sumup');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('sumup', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'sumup',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('sumup', 'api_key');
			return key;
		},
	};
}
export {
	sumupEndpointInputSchemas,
	sumupEndpointOutputSchemas,
} from './endpoints/types';
