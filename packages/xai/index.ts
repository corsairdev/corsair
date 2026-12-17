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
import { xaiEndpointMeta, xaiEndpointSchemas, xaiEndpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { xAISchema } from './schema';

export const xaiAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type xAIPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	hooks?: xAIPlugin<xAIPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof xaiEndpoints>;
};

export type xAIContext = CorsairPluginContext<
	typeof xAISchema,
	xAIPluginOptions,
	undefined,
	typeof xaiAuthConfig
>;
export type xAIBoundEndpoints = BindEndpoints<typeof xaiEndpoints>;

export type xAIPlugin<T extends xAIPluginOptions> = CorsairPlugin<
	'xai',
	typeof xAISchema,
	typeof xaiEndpoints,
	{},
	T,
	'api_key',
	typeof xaiAuthConfig
>;

export { xaiEndpointSchemas };

export function xai<const T extends xAIPluginOptions>(
	incoming: xAIPluginOptions & T = {} as xAIPluginOptions & T,
): xAIPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'xai',
		authConfig: xaiAuthConfig,
		schema: xAISchema,
		options,
		hooks: options.hooks,
		endpoints: xaiEndpoints,
		webhooks: {},
		endpointMeta: xaiEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof xaiEndpoints
		>,
		endpointSchemas: xaiEndpointSchemas,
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
			ctx: KeyBuilderContext<xAIPluginOptions, typeof xaiAuthConfig>,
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
				throw new AuthMissingError('xai', 'api_key');
			return key;
		},
	};
}
export {
	xaiEndpointInputSchemas,
	xaiEndpointOutputSchemas,
} from './endpoints/types';
