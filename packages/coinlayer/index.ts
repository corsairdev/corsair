import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { resolveApiKey } from './client';

import {
	coinlayerEndpointMeta,
	coinlayerEndpointSchemas,
	coinlayerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CoinlayerSchema } from './schema';

export const coinlayerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CoinlayerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: CoinlayerPlugin<CoinlayerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof coinlayerEndpoints>;
};

export type CoinlayerContext = CorsairPluginContext<
	typeof CoinlayerSchema,
	CoinlayerPluginOptions,
	undefined,
	typeof coinlayerAuthConfig
>;
export type CoinlayerBoundEndpoints = BindEndpoints<typeof coinlayerEndpoints>;

export type CoinlayerPlugin<T extends CoinlayerPluginOptions> = CorsairPlugin<
	'coinlayer',
	typeof CoinlayerSchema,
	typeof coinlayerEndpoints,
	{},
	T,
	'api_key',
	typeof coinlayerAuthConfig
>;

export { coinlayerEndpointSchemas };

export function coinlayer<const T extends CoinlayerPluginOptions>(
	// All options are optional. The empty default needs an assertion because
	// TypeScript cannot infer the caller's literal options type T from {}.
	incoming: CoinlayerPluginOptions & T = {} as CoinlayerPluginOptions & T,
): CoinlayerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'coinlayer',
		authConfig: coinlayerAuthConfig,
		schema: CoinlayerSchema,
		options,
		hooks: options.hooks,
		endpoints: coinlayerEndpoints,
		webhooks: {},
		endpointMeta: coinlayerEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof coinlayerEndpoints
		>,
		endpointSchemas: coinlayerEndpointSchemas,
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
				CoinlayerPluginOptions,
				typeof coinlayerAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	coinlayerEndpointInputSchemas,
	coinlayerEndpointOutputSchemas,
} from './endpoints/types';
