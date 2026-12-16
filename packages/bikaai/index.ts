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
	bikaaiEndpointMeta,
	bikaaiEndpointSchemas,
	bikaaiEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BikaAISchema } from './schema';

export const bikaaiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BikaAIPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: BikaAIPlugin<BikaAIPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bikaaiEndpoints>;
};

export type BikaAIContext = CorsairPluginContext<
	typeof BikaAISchema,
	BikaAIPluginOptions,
	undefined,
	typeof bikaaiAuthConfig
>;
export type BikaAIBoundEndpoints = BindEndpoints<typeof bikaaiEndpoints>;

export type BikaAIPlugin<T extends BikaAIPluginOptions> = CorsairPlugin<
	'bikaai',
	typeof BikaAISchema,
	typeof bikaaiEndpoints,
	{},
	T,
	'api_key',
	typeof bikaaiAuthConfig
>;

export { bikaaiEndpointSchemas };

// All plugin options are optional. The empty default needs the same generic
// type as supplied options so callers keep their inferred hook types.
export function bikaai<const T extends BikaAIPluginOptions>(
	incoming: BikaAIPluginOptions & T = {} as BikaAIPluginOptions & T,
): BikaAIPlugin<T> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? 'cautious',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bikaai',
		authConfig: bikaaiAuthConfig,
		schema: BikaAISchema,
		options,
		hooks: options.hooks,
		endpoints: bikaaiEndpoints,
		webhooks: {},
		endpointMeta: bikaaiEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof bikaaiEndpoints
		>,
		endpointSchemas: bikaaiEndpointSchemas,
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
			ctx: KeyBuilderContext<BikaAIPluginOptions, typeof bikaaiAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	bikaaiEndpointInputSchemas,
	bikaaiEndpointOutputSchemas,
} from './endpoints/types';
