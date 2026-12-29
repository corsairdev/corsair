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
	timetasticEndpointMeta,
	timetasticEndpointSchemas,
	timetasticEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TimetasticSchema } from './schema';

export const timetasticAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TimetasticPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: TimetasticPlugin<TimetasticPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof timetasticEndpoints>;
};

export type TimetasticContext = CorsairPluginContext<
	typeof TimetasticSchema,
	TimetasticPluginOptions,
	undefined,
	typeof timetasticAuthConfig
>;
export type TimetasticBoundEndpoints = BindEndpoints<
	typeof timetasticEndpoints
>;

export type TimetasticPlugin<T extends TimetasticPluginOptions> = CorsairPlugin<
	'timetastic',
	typeof TimetasticSchema,
	typeof timetasticEndpoints,
	{},
	T,
	'api_key',
	typeof timetasticAuthConfig
>;

export { timetasticEndpointSchemas };

// All plugin options are optional. TypeScript cannot infer the caller’s narrower
// option type from an omitted argument, so only the empty default needs a cast.
export function timetastic<const T extends TimetasticPluginOptions>(
	incoming: TimetasticPluginOptions & T = {} as TimetasticPluginOptions & T,
): TimetasticPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'timetastic',
		authConfig: timetasticAuthConfig,
		schema: TimetasticSchema,
		options,
		hooks: options.hooks,
		endpoints: timetasticEndpoints,
		webhooks: {},
		endpointMeta: timetasticEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof timetasticEndpoints
		>,
		endpointSchemas: timetasticEndpointSchemas,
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
	timetasticEndpointInputSchemas,
	timetasticEndpointOutputSchemas,
} from './endpoints/types';
