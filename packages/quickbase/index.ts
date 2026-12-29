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
	quickbaseEndpointMeta,
	quickbaseEndpointSchemas,
	quickbaseEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { QuickbaseSchema } from './schema';

export const quickbaseAuthConfig = {
	api_key: { account: ['subdomain'] },
} as const satisfies PluginAuthConfig;

export type QuickbasePluginOptions = {
	authType?: 'api_key';
	key?: string;
	subdomain?: string;
	hooks?: QuickbasePlugin<QuickbasePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof quickbaseEndpoints>;
};

export type QuickbaseContext = CorsairPluginContext<
	typeof QuickbaseSchema,
	QuickbasePluginOptions,
	undefined,
	typeof quickbaseAuthConfig
>;
export type QuickbaseBoundEndpoints = BindEndpoints<typeof quickbaseEndpoints>;

export type QuickbasePlugin<T extends QuickbasePluginOptions> = CorsairPlugin<
	'quickbase',
	typeof QuickbaseSchema,
	typeof quickbaseEndpoints,
	{},
	T,
	'api_key',
	typeof quickbaseAuthConfig
>;

export { quickbaseEndpointSchemas };

export function quickbase<const T extends QuickbasePluginOptions>(
	incoming?: QuickbasePluginOptions & T,
): QuickbasePlugin<T>;
export function quickbase(
	incoming: QuickbasePluginOptions = {},
): QuickbasePlugin<QuickbasePluginOptions> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'quickbase',
		authConfig: quickbaseAuthConfig,
		schema: QuickbaseSchema,
		options,
		hooks: options.hooks,
		endpoints: quickbaseEndpoints,
		webhooks: {},
		endpointMeta: quickbaseEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof quickbaseEndpoints
		>,
		endpointSchemas: quickbaseEndpointSchemas,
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
	quickbaseEndpointInputSchemas,
	quickbaseEndpointOutputSchemas,
} from './endpoints/types';
