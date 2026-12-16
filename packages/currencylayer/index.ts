import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { createKeyBuilder } from './auth';

import {
	currencylayerEndpointMeta,
	currencylayerEndpointSchemas,
	currencylayerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CurrencylayerSchema } from './schema';

export const currencylayerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CurrencylayerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: CurrencylayerPlugin<CurrencylayerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof currencylayerEndpoints>;
};

export type CurrencylayerContext = CorsairPluginContext<
	typeof CurrencylayerSchema,
	CurrencylayerPluginOptions,
	undefined,
	typeof currencylayerAuthConfig
>;
export type CurrencylayerBoundEndpoints = BindEndpoints<
	typeof currencylayerEndpoints
>;

export type CurrencylayerPlugin<T extends CurrencylayerPluginOptions> =
	CorsairPlugin<
		'currencylayer',
		typeof CurrencylayerSchema,
		typeof currencylayerEndpoints,
		{},
		T,
		'api_key',
		typeof currencylayerAuthConfig
	>;

export { currencylayerEndpointSchemas };

// All factory settings are optional. The empty default needs the generic
// type because callers can narrow individual settings to literal values.
export function currencylayer<const T extends CurrencylayerPluginOptions>(
	incoming: CurrencylayerPluginOptions & T = {} as CurrencylayerPluginOptions &
		T,
): CurrencylayerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'currencylayer',
		authConfig: currencylayerAuthConfig,
		schema: CurrencylayerSchema,
		options,
		hooks: options.hooks,
		endpoints: currencylayerEndpoints,
		webhooks: {},
		endpointMeta:
			currencylayerEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof currencylayerEndpoints
			>,
		endpointSchemas: currencylayerEndpointSchemas,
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
		keyBuilder: createKeyBuilder(options.key),
	};
}

export {
	currencylayerEndpointInputSchemas,
	currencylayerEndpointOutputSchemas,
} from './endpoints/types';
