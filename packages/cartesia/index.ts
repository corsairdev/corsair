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
import { storedValue } from './client';
import {
	cartesiaEndpointMeta,
	cartesiaEndpointSchemas,
	cartesiaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CartesiaSchema } from './schema';

export const cartesiaAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type CartesiaPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	hooks?: CartesiaPlugin<CartesiaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cartesiaEndpoints>;
};

export type CartesiaContext = CorsairPluginContext<
	typeof CartesiaSchema,
	CartesiaPluginOptions,
	undefined,
	typeof cartesiaAuthConfig
>;
export type CartesiaBoundEndpoints = BindEndpoints<typeof cartesiaEndpoints>;

export type CartesiaPlugin<T extends CartesiaPluginOptions> = CorsairPlugin<
	'cartesia',
	typeof CartesiaSchema,
	typeof cartesiaEndpoints,
	{},
	T,
	'api_key',
	typeof cartesiaAuthConfig
>;

export { cartesiaEndpointSchemas };

export function cartesia<const T extends CartesiaPluginOptions>(
	incoming: CartesiaPluginOptions & T = {} as CartesiaPluginOptions & T,
): CartesiaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cartesia',
		authConfig: cartesiaAuthConfig,
		schema: CartesiaSchema,
		options,
		hooks: options.hooks,
		endpoints: cartesiaEndpoints,
		webhooks: {},
		endpointMeta: cartesiaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof cartesiaEndpoints
		>,
		endpointSchemas: cartesiaEndpointSchemas,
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
			ctx: KeyBuilderContext<CartesiaPluginOptions, typeof cartesiaAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('cartesia', 'api_key');
			return key;
		},
	};
}
export {
	cartesiaEndpointInputSchemas,
	cartesiaEndpointOutputSchemas,
} from './endpoints/types';
