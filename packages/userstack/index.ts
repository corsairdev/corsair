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
	userstackEndpointMeta,
	userstackEndpointSchemas,
	userstackEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { UserstackSchema } from './schema';

export const userstackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type UserstackPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: UserstackPlugin<UserstackPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof userstackEndpoints>;
};

export type UserstackContext = CorsairPluginContext<
	typeof UserstackSchema,
	UserstackPluginOptions,
	undefined,
	typeof userstackAuthConfig
>;
export type UserstackBoundEndpoints = BindEndpoints<typeof userstackEndpoints>;

export type UserstackPlugin<T extends UserstackPluginOptions> = CorsairPlugin<
	'userstack',
	typeof UserstackSchema,
	typeof userstackEndpoints,
	{},
	T,
	'api_key',
	typeof userstackAuthConfig
>;

export { userstackEndpointSchemas };

export function userstack<const T extends UserstackPluginOptions>(
	// All options are optional. The empty default needs an assertion because
	// TypeScript cannot infer the caller's literal options type T from {}.
	incoming: UserstackPluginOptions & T = {} as UserstackPluginOptions & T,
): UserstackPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'userstack',
		authConfig: userstackAuthConfig,
		schema: UserstackSchema,
		options,
		hooks: options.hooks,
		endpoints: userstackEndpoints,
		webhooks: {},
		endpointMeta: userstackEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof userstackEndpoints
		>,
		endpointSchemas: userstackEndpointSchemas,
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
				UserstackPluginOptions,
				typeof userstackAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	userstackEndpointInputSchemas,
	userstackEndpointOutputSchemas,
} from './endpoints/types';
