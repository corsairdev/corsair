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
import { AuthMissingError } from 'corsair/core';
import { resolveApiKey } from './client';
import {
	msg91EndpointMeta,
	msg91EndpointSchemas,
	msg91Endpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MSG91Schema } from './schema';
export const msg91AuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MSG91PluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: MSG91Plugin<MSG91PluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof msg91Endpoints>;
};

export type MSG91Context = CorsairPluginContext<
	typeof MSG91Schema,
	MSG91PluginOptions,
	undefined,
	typeof msg91AuthConfig
>;
export type MSG91BoundEndpoints = BindEndpoints<typeof msg91Endpoints>;

export type MSG91Plugin<T extends MSG91PluginOptions> = CorsairPlugin<
	'msg91',
	typeof MSG91Schema,
	typeof msg91Endpoints,
	{},
	T,
	'api_key',
	typeof msg91AuthConfig
>;

export { msg91EndpointSchemas };

export function msg91<const T extends MSG91PluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: MSG91PluginOptions & T = {} as MSG91PluginOptions & T,
): MSG91Plugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'msg91',
		authConfig: msg91AuthConfig,
		schema: MSG91Schema,
		options,
		hooks: options.hooks,
		endpoints: msg91Endpoints,
		webhooks: {},
		endpointMeta: msg91EndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof msg91Endpoints
		>,
		endpointSchemas: msg91EndpointSchemas,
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
			ctx: KeyBuilderContext<MSG91PluginOptions, typeof msg91AuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	msg91EndpointInputSchemas,
	msg91EndpointOutputSchemas,
} from './endpoints/types';
