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
import { TradierSchema } from './schema';

export const tradierAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const OAUTH = 'https://api.tradier.com/v1/oauth';
const defaultAuthType = 'oauth_2' as const;
export type TradierPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	hooks?: TradierPlugin<TradierPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TradierContext = CorsairPluginContext<
	typeof TradierSchema,
	TradierPluginOptions,
	undefined,
	typeof tradierAuthConfig
>;
export type TradierBoundEndpoints = BindEndpoints<typeof endpoints>;

export type TradierPlugin<T extends TradierPluginOptions> = CorsairPlugin<
	'tradier',
	typeof TradierSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof tradierAuthConfig
>;

export { endpointSchemas as tradierEndpointSchemas };
export {
	tradierEndpointInputSchemas,
	tradierEndpointOutputSchemas,
} from './endpoints/types';

export function tradier<const T extends TradierPluginOptions>(
	incoming: TradierPluginOptions & T = {} as TradierPluginOptions & T,
): TradierPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'tradier',
		authConfig: tradierAuthConfig,
		oauthConfig: {
			providerName: 'Tradier',
			authUrl: `${OAUTH}/authorize`,
			tokenUrl: `${OAUTH}/accesstoken`,
			// Without stream: no operation opens a stream.
			scopes: ['read', 'write', 'market', 'trade'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'basic',
		},
		schema: TradierSchema,
		options,
		hooks: options.hooks,
		endpoints,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
			ctx: KeyBuilderContext<TradierPluginOptions, typeof tradierAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('tradier', 'managed');
				return resolveManagedAccessToken(ctx, 'tradier');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('tradier', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'tradier',
					// Tradier renews at another address than it exchanges a code.
					tokenUrl: `${OAUTH}/refreshtoken`,
					tokenAuthMethod: 'basic',
				});
			}
			throw new AuthMissingError('tradier', 'oauth_2');
		},
	};
}
