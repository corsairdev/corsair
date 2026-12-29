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
	nationalparksEndpointMeta,
	nationalparksEndpointSchemas,
	nationalparksEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { NationalParksSchema } from './schema';

export const nationalparksAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type NationalParksPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: NationalParksPlugin<NationalParksPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nationalparksEndpoints>;
};

export type NationalParksContext = CorsairPluginContext<
	typeof NationalParksSchema,
	NationalParksPluginOptions,
	undefined,
	typeof nationalparksAuthConfig
>;
export type NationalParksBoundEndpoints = BindEndpoints<
	typeof nationalparksEndpoints
>;

export type NationalParksPlugin<T extends NationalParksPluginOptions> =
	CorsairPlugin<
		'nationalparks',
		typeof NationalParksSchema,
		typeof nationalparksEndpoints,
		{},
		T,
		'api_key',
		typeof nationalparksAuthConfig
	>;

export { nationalparksEndpointSchemas };

export function nationalparks<const T extends NationalParksPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: NationalParksPluginOptions & T = {} as NationalParksPluginOptions &
		T,
): NationalParksPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'nationalparks',
		authConfig: nationalparksAuthConfig,
		schema: NationalParksSchema,
		options,
		hooks: options.hooks,
		endpoints: nationalparksEndpoints,
		webhooks: {},
		endpointMeta:
			nationalparksEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof nationalparksEndpoints
			>,
		endpointSchemas: nationalparksEndpointSchemas,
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
				NationalParksPluginOptions,
				typeof nationalparksAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	nationalparksEndpointInputSchemas,
	nationalparksEndpointOutputSchemas,
} from './endpoints/types';
