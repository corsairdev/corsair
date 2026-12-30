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
	miruEndpointMeta,
	miruEndpointSchemas,
	miruEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MiruSchema } from './schema';

export const miruAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MiruPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: MiruPlugin<MiruPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof miruEndpoints>;
};

export type MiruContext = CorsairPluginContext<
	typeof MiruSchema,
	MiruPluginOptions,
	undefined,
	typeof miruAuthConfig
>;
export type MiruBoundEndpoints = BindEndpoints<typeof miruEndpoints>;

export type MiruPlugin<T extends MiruPluginOptions> = CorsairPlugin<
	'miru',
	typeof MiruSchema,
	typeof miruEndpoints,
	{},
	T,
	'api_key',
	typeof miruAuthConfig
>;

export { miruEndpointSchemas };

export function miru<const T extends MiruPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: MiruPluginOptions & T = {} as MiruPluginOptions & T,
): MiruPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'miru',
		authConfig: miruAuthConfig,
		schema: MiruSchema,
		options,
		hooks: options.hooks,
		endpoints: miruEndpoints,
		webhooks: {},
		endpointMeta: miruEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof miruEndpoints
		>,
		endpointSchemas: miruEndpointSchemas,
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
			ctx: KeyBuilderContext<MiruPluginOptions, typeof miruAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	miruEndpointInputSchemas,
	miruEndpointOutputSchemas,
} from './endpoints/types';
