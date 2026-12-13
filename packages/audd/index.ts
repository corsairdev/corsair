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
	auddEndpointMeta,
	auddEndpointSchemas,
	auddEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { AudDSchema } from './schema';

export const auddAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type AudDPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: AudDPlugin<AudDPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof auddEndpoints>;
};

export type AudDContext = CorsairPluginContext<
	typeof AudDSchema,
	AudDPluginOptions,
	undefined,
	typeof auddAuthConfig
>;
export type AudDBoundEndpoints = BindEndpoints<typeof auddEndpoints>;

export type AudDPlugin<T extends AudDPluginOptions> = CorsairPlugin<
	'audd',
	typeof AudDSchema,
	typeof auddEndpoints,
	{},
	T,
	'api_key',
	typeof auddAuthConfig
>;

export { auddEndpointSchemas };

// All plugin options are optional. TypeScript cannot infer the caller’s narrower
// option type from an omitted argument, so only the empty default needs a cast.
export function audd<const T extends AudDPluginOptions>(
	incoming: AudDPluginOptions & T = {} as AudDPluginOptions & T,
): AudDPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'audd',
		authConfig: auddAuthConfig,
		schema: AudDSchema,
		options,
		hooks: options.hooks,
		endpoints: auddEndpoints,
		webhooks: {},
		endpointMeta: auddEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof auddEndpoints
		>,
		endpointSchemas: auddEndpointSchemas,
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
	auddEndpointInputSchemas,
	auddEndpointOutputSchemas,
} from './endpoints/types';
