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
	bulkemailcheckerEndpointMeta,
	bulkemailcheckerEndpointSchemas,
	bulkemailcheckerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { BulkEmailCheckerSchema } from './schema';

export const bulkemailcheckerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BulkEmailCheckerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: BulkEmailCheckerPlugin<BulkEmailCheckerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bulkemailcheckerEndpoints>;
};

export type BulkEmailCheckerContext = CorsairPluginContext<
	typeof BulkEmailCheckerSchema,
	BulkEmailCheckerPluginOptions,
	undefined,
	typeof bulkemailcheckerAuthConfig
>;
export type BulkEmailCheckerBoundEndpoints = BindEndpoints<
	typeof bulkemailcheckerEndpoints
>;

export type BulkEmailCheckerPlugin<T extends BulkEmailCheckerPluginOptions> =
	CorsairPlugin<
		'bulkemailchecker',
		typeof BulkEmailCheckerSchema,
		typeof bulkemailcheckerEndpoints,
		{},
		T,
		'api_key',
		typeof bulkemailcheckerAuthConfig
	>;

export { bulkemailcheckerEndpointSchemas };

// All plugin options are optional. The empty default needs the same generic
// type as supplied options so callers keep their inferred hook types.
export function bulkemailchecker<const T extends BulkEmailCheckerPluginOptions>(
	incoming: BulkEmailCheckerPluginOptions &
		T = {} as BulkEmailCheckerPluginOptions & T,
): BulkEmailCheckerPlugin<T> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? 'strict',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bulkemailchecker',
		authConfig: bulkemailcheckerAuthConfig,
		schema: BulkEmailCheckerSchema,
		options,
		hooks: options.hooks,
		endpoints: bulkemailcheckerEndpoints,
		webhooks: {},
		endpointMeta:
			bulkemailcheckerEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof bulkemailcheckerEndpoints
			>,
		endpointSchemas: bulkemailcheckerEndpointSchemas,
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
				BulkEmailCheckerPluginOptions,
				typeof bulkemailcheckerAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	bulkemailcheckerEndpointInputSchemas,
	bulkemailcheckerEndpointOutputSchemas,
} from './endpoints/types';
