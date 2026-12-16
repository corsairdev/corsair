import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { createKeyBuilder } from './client';
import {
	docamaticEndpointMeta,
	docamaticEndpointSchemas,
	docamaticEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DocamaticSchema } from './schema';

export const docamaticAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DocamaticPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: DocamaticPlugin<DocamaticPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof docamaticEndpoints>;
};

export type DocamaticContext = CorsairPluginContext<
	typeof DocamaticSchema,
	DocamaticPluginOptions,
	undefined,
	typeof docamaticAuthConfig
>;
export type DocamaticBoundEndpoints = BindEndpoints<typeof docamaticEndpoints>;

export type DocamaticPlugin<T extends DocamaticPluginOptions> = CorsairPlugin<
	'docamatic',
	typeof DocamaticSchema,
	typeof docamaticEndpoints,
	{},
	T,
	'api_key',
	typeof docamaticAuthConfig
>;

export { docamaticEndpointSchemas };

// All plugin options are optional. TypeScript cannot infer the caller’s narrower
// option type from an omitted argument, so only the empty default needs a cast.
export function docamatic<const T extends DocamaticPluginOptions>(
	incoming: DocamaticPluginOptions & T = {} as DocamaticPluginOptions & T,
): DocamaticPlugin<T> {
	const options = {
		...incoming,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? ('cautious' as const),
		},
		authType: 'api_key' as const,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'docamatic',
		authConfig: docamaticAuthConfig,
		schema: DocamaticSchema,
		options,
		hooks: options.hooks,
		endpoints: docamaticEndpoints,
		webhooks: {},
		endpointMeta: docamaticEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof docamaticEndpoints
		>,
		endpointSchemas: docamaticEndpointSchemas,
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
		keyBuilder: createKeyBuilder(options),
	};
}

export {
	docamaticEndpointInputSchemas,
	docamaticEndpointOutputSchemas,
} from './endpoints/types';
