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
	snipeitEndpointMeta,
	snipeitEndpointSchemas,
	snipeitEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SnipeITSchema } from './schema';

export const snipeitAuthConfig = {
	api_key: { account: ['subdomain'] },
} as const satisfies PluginAuthConfig;

export type SnipeITPluginOptions = {
	authType?: 'api_key';
	key?: string;
	subdomain?: string;
	hooks?: SnipeITPlugin<SnipeITPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof snipeitEndpoints>;
};

export type SnipeITContext = CorsairPluginContext<
	typeof SnipeITSchema,
	SnipeITPluginOptions,
	undefined,
	typeof snipeitAuthConfig
>;
export type SnipeITBoundEndpoints = BindEndpoints<typeof snipeitEndpoints>;

export type SnipeITPlugin<T extends SnipeITPluginOptions> = CorsairPlugin<
	'snipeit',
	typeof SnipeITSchema,
	typeof snipeitEndpoints,
	{},
	T,
	'api_key',
	typeof snipeitAuthConfig
>;

export { snipeitEndpointSchemas };

export function snipeit<const T extends SnipeITPluginOptions>(
	incoming?: SnipeITPluginOptions & T,
): SnipeITPlugin<T>;
export function snipeit(
	incoming: SnipeITPluginOptions = {},
): SnipeITPlugin<SnipeITPluginOptions> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'snipeit',
		authConfig: snipeitAuthConfig,
		schema: SnipeITSchema,
		options,
		hooks: options.hooks,
		endpoints: snipeitEndpoints,
		webhooks: {},
		endpointMeta: snipeitEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof snipeitEndpoints
		>,
		endpointSchemas: snipeitEndpointSchemas,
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
	snipeitEndpointInputSchemas,
	snipeitEndpointOutputSchemas,
} from './endpoints/types';
