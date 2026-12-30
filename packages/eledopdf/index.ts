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
	eledopdfEndpointMeta,
	eledopdfEndpointSchemas,
	eledopdfEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { EledoSchema } from './schema';

export const eledopdfAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type EledoPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: EledoPlugin<EledoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof eledopdfEndpoints>;
};

export type EledoContext = CorsairPluginContext<
	typeof EledoSchema,
	EledoPluginOptions,
	undefined,
	typeof eledopdfAuthConfig
>;
export type EledoBoundEndpoints = BindEndpoints<typeof eledopdfEndpoints>;

export type EledoPlugin<T extends EledoPluginOptions> = CorsairPlugin<
	'eledopdf',
	typeof EledoSchema,
	typeof eledopdfEndpoints,
	{},
	T,
	'api_key',
	typeof eledopdfAuthConfig
>;

export { eledopdfEndpointSchemas };

export function eledopdf<const T extends EledoPluginOptions>(
	// All options are optional. The empty default needs an assertion because
	// TypeScript cannot infer the caller's literal options type T from {}.
	incoming: EledoPluginOptions & T = {} as EledoPluginOptions & T,
): EledoPlugin<T> {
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
		id: 'eledopdf',
		authConfig: eledopdfAuthConfig,
		schema: EledoSchema,
		options,
		hooks: options.hooks,
		endpoints: eledopdfEndpoints,
		webhooks: {},
		endpointMeta: eledopdfEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof eledopdfEndpoints
		>,
		endpointSchemas: eledopdfEndpointSchemas,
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
			ctx: KeyBuilderContext<EledoPluginOptions, typeof eledopdfAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	eledopdfEndpointInputSchemas,
	eledopdfEndpointOutputSchemas,
} from './endpoints/types';
