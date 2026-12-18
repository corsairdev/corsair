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
	listmonkEndpointMeta,
	listmonkEndpointSchemas,
	listmonkEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ListmonkSchema } from './schema';
export const listmonkAuthConfig = {
	api_key: { account: ['api_secret', 'base_url'] as const },
} as const satisfies PluginAuthConfig;

export type ListmonkPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	key?: string;
	secret?: string;
	hooks?: ListmonkPlugin<ListmonkPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof listmonkEndpoints>;
};

export type ListmonkContext = CorsairPluginContext<
	typeof ListmonkSchema,
	ListmonkPluginOptions,
	undefined,
	typeof listmonkAuthConfig
>;
export type ListmonkBoundEndpoints = BindEndpoints<typeof listmonkEndpoints>;

export type ListmonkPlugin<T extends ListmonkPluginOptions> = CorsairPlugin<
	'listmonk',
	typeof ListmonkSchema,
	typeof listmonkEndpoints,
	{},
	T,
	'api_key',
	typeof listmonkAuthConfig
>;

export { listmonkEndpointSchemas };

export function listmonk<const T extends ListmonkPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: ListmonkPluginOptions & T = {} as ListmonkPluginOptions & T,
): ListmonkPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'listmonk',
		authConfig: listmonkAuthConfig,
		schema: ListmonkSchema,
		options,
		hooks: options.hooks,
		endpoints: listmonkEndpoints,
		webhooks: {},
		endpointMeta: listmonkEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof listmonkEndpoints
		>,
		endpointSchemas: listmonkEndpointSchemas,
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
			ctx: KeyBuilderContext<ListmonkPluginOptions, typeof listmonkAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key, options.secret, options.baseUrl);
		},
	};
}

export {
	listmonkEndpointInputSchemas,
	listmonkEndpointOutputSchemas,
} from './endpoints/types';
