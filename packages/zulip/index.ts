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
	zulipEndpointMeta,
	zulipEndpointSchemas,
	zulipEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ZulipSchema } from './schema';
export const zulipAuthConfig = {
	api_key: { account: ['api_secret', 'base_url'] as const },
} as const satisfies PluginAuthConfig;

export type ZulipPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	key?: string;
	secret?: string;
	hooks?: ZulipPlugin<ZulipPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zulipEndpoints>;
};

export type ZulipContext = CorsairPluginContext<
	typeof ZulipSchema,
	ZulipPluginOptions,
	undefined,
	typeof zulipAuthConfig
>;
export type ZulipBoundEndpoints = BindEndpoints<typeof zulipEndpoints>;

export type ZulipPlugin<T extends ZulipPluginOptions> = CorsairPlugin<
	'zulip',
	typeof ZulipSchema,
	typeof zulipEndpoints,
	{},
	T,
	'api_key',
	typeof zulipAuthConfig
>;

export { zulipEndpointSchemas };

export function zulip<const T extends ZulipPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: ZulipPluginOptions & T = {} as ZulipPluginOptions & T,
): ZulipPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'zulip',
		authConfig: zulipAuthConfig,
		schema: ZulipSchema,
		options,
		hooks: options.hooks,
		endpoints: zulipEndpoints,
		webhooks: {},
		endpointMeta: zulipEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof zulipEndpoints
		>,
		endpointSchemas: zulipEndpointSchemas,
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
			ctx: KeyBuilderContext<ZulipPluginOptions, typeof zulipAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key, options.secret, options.baseUrl);
		},
	};
}

export {
	zulipEndpointInputSchemas,
	zulipEndpointOutputSchemas,
} from './endpoints/types';
