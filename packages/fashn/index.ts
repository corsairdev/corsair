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
	fashnEndpointMeta,
	fashnEndpointSchemas,
	fashnEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FASHNSchema } from './schema';

export const fashnAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type FASHNPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	hooks?: FASHNPlugin<FASHNPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof fashnEndpoints>;
};

export type FASHNContext = CorsairPluginContext<
	typeof FASHNSchema,
	FASHNPluginOptions,
	undefined,
	typeof fashnAuthConfig
>;
export type FASHNBoundEndpoints = BindEndpoints<typeof fashnEndpoints>;

export type FASHNPlugin<T extends FASHNPluginOptions> = CorsairPlugin<
	'fashn',
	typeof FASHNSchema,
	typeof fashnEndpoints,
	{},
	T,
	'api_key',
	typeof fashnAuthConfig
>;

export { fashnEndpointSchemas };

export function fashn<const T extends FASHNPluginOptions>(
	incoming: FASHNPluginOptions & T = {} as FASHNPluginOptions & T,
): FASHNPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fashn',
		authConfig: fashnAuthConfig,
		schema: FASHNSchema,
		options,
		hooks: options.hooks,
		endpoints: fashnEndpoints,
		webhooks: {},
		endpointMeta: fashnEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof fashnEndpoints
		>,
		endpointSchemas: fashnEndpointSchemas,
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
			ctx: KeyBuilderContext<FASHNPluginOptions, typeof fashnAuthConfig>,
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
				throw new AuthMissingError('fashn', 'api_key');
			return key;
		},
	};
}
export {
	fashnEndpointInputSchemas,
	fashnEndpointOutputSchemas,
} from './endpoints/types';
