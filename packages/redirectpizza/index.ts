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
import { resolveApiKey } from './client';

import {
	redirectpizzaEndpointMeta,
	redirectpizzaEndpointSchemas,
	redirectpizzaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { RedirectPizzaSchema } from './schema';

export const redirectpizzaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type RedirectPizzaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: RedirectPizzaPlugin<RedirectPizzaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof redirectpizzaEndpoints>;
};

export type RedirectPizzaContext = CorsairPluginContext<
	typeof RedirectPizzaSchema,
	RedirectPizzaPluginOptions,
	undefined,
	typeof redirectpizzaAuthConfig
>;
export type RedirectPizzaBoundEndpoints = BindEndpoints<
	typeof redirectpizzaEndpoints
>;

export type RedirectPizzaPlugin<T extends RedirectPizzaPluginOptions> =
	CorsairPlugin<
		'redirectpizza',
		typeof RedirectPizzaSchema,
		typeof redirectpizzaEndpoints,
		{},
		T,
		'api_key',
		typeof redirectpizzaAuthConfig
	>;

export { redirectpizzaEndpointSchemas };

export function redirectpizza<const T extends RedirectPizzaPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: RedirectPizzaPluginOptions & T = {} as RedirectPizzaPluginOptions &
		T,
): RedirectPizzaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'redirectpizza',
		authConfig: redirectpizzaAuthConfig,
		schema: RedirectPizzaSchema,
		options,
		hooks: options.hooks,
		endpoints: redirectpizzaEndpoints,
		webhooks: {},
		endpointMeta:
			redirectpizzaEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof redirectpizzaEndpoints
			>,
		endpointSchemas: redirectpizzaEndpointSchemas,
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
				RedirectPizzaPluginOptions,
				typeof redirectpizzaAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	redirectpizzaEndpointInputSchemas,
	redirectpizzaEndpointOutputSchemas,
} from './endpoints/types';
