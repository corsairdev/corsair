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
	weaviateEndpointMeta,
	weaviateEndpointSchemas,
	weaviateEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { WeaviateSchema } from './schema';

export const weaviateAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type WeaviatePluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	base_url?: string;
	hooks?: WeaviatePlugin<WeaviatePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof weaviateEndpoints>;
};

export type WeaviateContext = CorsairPluginContext<
	typeof WeaviateSchema,
	WeaviatePluginOptions,
	undefined,
	typeof weaviateAuthConfig
>;
export type WeaviateBoundEndpoints = BindEndpoints<typeof weaviateEndpoints>;

export type WeaviatePlugin<T extends WeaviatePluginOptions> = CorsairPlugin<
	'weaviate',
	typeof WeaviateSchema,
	typeof weaviateEndpoints,
	{},
	T,
	'api_key',
	typeof weaviateAuthConfig
>;

export { weaviateEndpointSchemas };

export function weaviate<const T extends WeaviatePluginOptions>(
	incoming: WeaviatePluginOptions & T = {} as WeaviatePluginOptions & T,
): WeaviatePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'weaviate',
		authConfig: weaviateAuthConfig,
		schema: WeaviateSchema,
		options,
		hooks: options.hooks,
		endpoints: weaviateEndpoints,
		webhooks: {},
		endpointMeta: weaviateEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof weaviateEndpoints
		>,
		endpointSchemas: weaviateEndpointSchemas,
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
			ctx: KeyBuilderContext<WeaviatePluginOptions, typeof weaviateAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [saved, field] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_base_url?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const value = field ?? (fallback ? options.base_url : undefined);
			// An option key configured for a specific cluster must never follow a different stored URL.
			if (
				!saved &&
				fallback &&
				field &&
				options.base_url &&
				field !== options.base_url
			)
				throw new AuthMissingError('weaviate', 'api_key');
			const key = saved ?? (fallback ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('weaviate', 'api_key');
			if (!value || !/^[!-~]+$/.test(value))
				throw new AuthMissingError('weaviate', 'api_key');
			return value + '\n' + key;
		},
	};
}
export {
	weaviateEndpointInputSchemas,
	weaviateEndpointOutputSchemas,
} from './endpoints/types';
