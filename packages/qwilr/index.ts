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
import { resolveApiKey } from './client.js';

import {
	qwilrEndpointMeta,
	qwilrEndpointSchemas,
	qwilrEndpoints,
} from './endpoints/index.js';
import { errorHandlers } from './error-handlers.js';
import { QwilrSchema } from './schema';

// The plugin validator requires the schema directory import at runtime.
// Published declarations use an explicit file extension for NodeNext.
type QwilrDatabaseSchema = typeof import('./schema/index.js').QwilrSchema;

export const qwilrAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type QwilrPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: QwilrPlugin<QwilrPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof qwilrEndpoints>;
};

export type QwilrContext = CorsairPluginContext<
	QwilrDatabaseSchema,
	QwilrPluginOptions,
	undefined,
	typeof qwilrAuthConfig
>;
export type QwilrBoundEndpoints = BindEndpoints<typeof qwilrEndpoints>;

export type QwilrPlugin<T extends QwilrPluginOptions> = CorsairPlugin<
	'qwilr',
	QwilrDatabaseSchema,
	typeof qwilrEndpoints,
	{},
	T,
	'api_key',
	typeof qwilrAuthConfig
>;

export { qwilrEndpointSchemas };

export function qwilr<const T extends QwilrPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: QwilrPluginOptions & T = {} as QwilrPluginOptions & T,
): QwilrPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'qwilr',
		authConfig: qwilrAuthConfig,
		schema: QwilrSchema,
		options,
		hooks: options.hooks,
		endpoints: qwilrEndpoints,
		webhooks: {},
		endpointMeta: qwilrEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof qwilrEndpoints
		>,
		endpointSchemas: qwilrEndpointSchemas,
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
			ctx: KeyBuilderContext<QwilrPluginOptions, typeof qwilrAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	qwilrEndpointInputSchemas,
	qwilrEndpointOutputSchemas,
} from './endpoints/types.js';
