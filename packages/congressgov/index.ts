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
	congressgovEndpointMeta,
	congressgovEndpointSchemas,
	congressgovEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CongressGovSchema } from './schema';

export const congressgovAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CongressGovPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: CongressGovPlugin<CongressGovPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof congressgovEndpoints>;
};

export type CongressGovContext = CorsairPluginContext<
	typeof CongressGovSchema,
	CongressGovPluginOptions,
	undefined,
	typeof congressgovAuthConfig
>;
export type CongressGovBoundEndpoints = BindEndpoints<
	typeof congressgovEndpoints
>;

export type CongressGovPlugin<T extends CongressGovPluginOptions> =
	CorsairPlugin<
		'congressgov',
		typeof CongressGovSchema,
		typeof congressgovEndpoints,
		{},
		T,
		'api_key',
		typeof congressgovAuthConfig
	>;

export { congressgovEndpointSchemas };

export function congressgov<const T extends CongressGovPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: CongressGovPluginOptions & T = {} as CongressGovPluginOptions & T,
): CongressGovPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'congressgov',
		authConfig: congressgovAuthConfig,
		schema: CongressGovSchema,
		options,
		hooks: options.hooks,
		endpoints: congressgovEndpoints,
		webhooks: {},
		endpointMeta: congressgovEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof congressgovEndpoints
		>,
		endpointSchemas: congressgovEndpointSchemas,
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
				CongressGovPluginOptions,
				typeof congressgovAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	congressgovEndpointInputSchemas,
	congressgovEndpointOutputSchemas,
} from './endpoints/types';
