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
	leadboxerEndpointMeta,
	leadboxerEndpointSchemas,
	leadboxerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LeadBoxerSchema } from './schema';

export const leadboxerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LeadBoxerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: LeadBoxerPlugin<LeadBoxerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof leadboxerEndpoints>;
};

export type LeadBoxerContext = CorsairPluginContext<
	typeof LeadBoxerSchema,
	LeadBoxerPluginOptions,
	undefined,
	typeof leadboxerAuthConfig
>;
export type LeadBoxerBoundEndpoints = BindEndpoints<typeof leadboxerEndpoints>;

export type LeadBoxerPlugin<T extends LeadBoxerPluginOptions> = CorsairPlugin<
	'leadboxer',
	typeof LeadBoxerSchema,
	typeof leadboxerEndpoints,
	{},
	T,
	'api_key',
	typeof leadboxerAuthConfig
>;

export { leadboxerEndpointSchemas };

// All plugin options are optional. The empty default needs the same generic
// type as supplied options so callers keep their inferred hook types.
export function leadboxer<const T extends LeadBoxerPluginOptions>(
	incoming: LeadBoxerPluginOptions & T = {} as LeadBoxerPluginOptions & T,
): LeadBoxerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'leadboxer',
		authConfig: leadboxerAuthConfig,
		schema: LeadBoxerSchema,
		options,
		hooks: options.hooks,
		endpoints: leadboxerEndpoints,
		webhooks: {},
		endpointMeta: leadboxerEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof leadboxerEndpoints
		>,
		endpointSchemas: leadboxerEndpointSchemas,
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
				LeadBoxerPluginOptions,
				typeof leadboxerAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	leadboxerEndpointInputSchemas,
	leadboxerEndpointOutputSchemas,
} from './endpoints/types';
