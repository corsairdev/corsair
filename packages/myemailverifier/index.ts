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
	myemailverifierEndpointMeta,
	myemailverifierEndpointSchemas,
	myemailverifierEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MyEmailVerifierSchema } from './schema';

export const myemailverifierAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MyEmailVerifierPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: MyEmailVerifierPlugin<MyEmailVerifierPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof myemailverifierEndpoints>;
};

export type MyEmailVerifierContext = CorsairPluginContext<
	typeof MyEmailVerifierSchema,
	MyEmailVerifierPluginOptions,
	undefined,
	typeof myemailverifierAuthConfig
>;
export type MyEmailVerifierBoundEndpoints = BindEndpoints<
	typeof myemailverifierEndpoints
>;

export type MyEmailVerifierPlugin<T extends MyEmailVerifierPluginOptions> =
	CorsairPlugin<
		'myemailverifier',
		typeof MyEmailVerifierSchema,
		typeof myemailverifierEndpoints,
		{},
		T,
		'api_key',
		typeof myemailverifierAuthConfig
	>;

export { myemailverifierEndpointSchemas };

export function myemailverifier<const T extends MyEmailVerifierPluginOptions>(
	incoming?: MyEmailVerifierPluginOptions & T,
): MyEmailVerifierPlugin<T>;
export function myemailverifier(
	incoming: MyEmailVerifierPluginOptions = {},
): MyEmailVerifierPlugin<MyEmailVerifierPluginOptions> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'myemailverifier',
		authConfig: myemailverifierAuthConfig,
		schema: MyEmailVerifierSchema,
		options,
		hooks: options.hooks,
		endpoints: myemailverifierEndpoints,
		webhooks: {},
		endpointMeta:
			myemailverifierEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof myemailverifierEndpoints
			>,
		endpointSchemas: myemailverifierEndpointSchemas,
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
	myemailverifierEndpointInputSchemas,
	myemailverifierEndpointOutputSchemas,
} from './endpoints/types';
