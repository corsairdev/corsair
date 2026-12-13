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
	assembledEndpointMeta,
	assembledEndpointSchemas,
	assembledEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { AssembledSchema } from './schema';

export const assembledAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AssembledPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: AssembledPlugin<AssembledPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof assembledEndpoints>;
};

export type AssembledContext = CorsairPluginContext<
	typeof AssembledSchema,
	AssembledPluginOptions,
	undefined,
	typeof assembledAuthConfig
>;
export type AssembledBoundEndpoints = BindEndpoints<typeof assembledEndpoints>;

export type AssembledPlugin<T extends AssembledPluginOptions> = CorsairPlugin<
	'assembled',
	typeof AssembledSchema,
	typeof assembledEndpoints,
	{},
	T,
	'api_key',
	typeof assembledAuthConfig
>;

export { assembledEndpointSchemas };

export function assembled<const T extends AssembledPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: AssembledPluginOptions & T = {} as AssembledPluginOptions & T,
): AssembledPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'assembled',
		authConfig: assembledAuthConfig,
		schema: AssembledSchema,
		options,
		hooks: options.hooks,
		endpoints: assembledEndpoints,
		webhooks: {},
		endpointMeta: assembledEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof assembledEndpoints
		>,
		endpointSchemas: assembledEndpointSchemas,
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
				AssembledPluginOptions,
				typeof assembledAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	assembledEndpointInputSchemas,
	assembledEndpointOutputSchemas,
} from './endpoints/types';
