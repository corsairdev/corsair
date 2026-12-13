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
	clerkEndpointMeta,
	clerkEndpointSchemas,
	clerkEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ClerkSchema } from './schema';

export const clerkAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ClerkPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: ClerkPlugin<ClerkPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof clerkEndpoints>;
};

export type ClerkContext = CorsairPluginContext<
	typeof ClerkSchema,
	ClerkPluginOptions,
	undefined,
	typeof clerkAuthConfig
>;
export type ClerkBoundEndpoints = BindEndpoints<typeof clerkEndpoints>;

export type ClerkPlugin<T extends ClerkPluginOptions> = CorsairPlugin<
	'clerk',
	typeof ClerkSchema,
	typeof clerkEndpoints,
	{},
	T,
	'api_key',
	typeof clerkAuthConfig
>;

export { clerkEndpointSchemas };

export function clerk<const T extends ClerkPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: ClerkPluginOptions & T = {} as ClerkPluginOptions & T,
): ClerkPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'clerk',
		authConfig: clerkAuthConfig,
		schema: ClerkSchema,
		options,
		hooks: options.hooks,
		endpoints: clerkEndpoints,
		webhooks: {},
		endpointMeta: clerkEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof clerkEndpoints
		>,
		endpointSchemas: clerkEndpointSchemas,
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
			ctx: KeyBuilderContext<ClerkPluginOptions, typeof clerkAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	clerkEndpointInputSchemas,
	clerkEndpointOutputSchemas,
} from './endpoints/types';
