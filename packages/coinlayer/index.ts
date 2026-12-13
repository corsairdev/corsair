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
import { AuthMissingError } from 'corsair/core';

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
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('coinlayer', 'api_key');
			return key;
		},
	};
}

export {
	coinlayerEndpointInputSchemas,
	coinlayerEndpointOutputSchemas,
} from './endpoints/types';
