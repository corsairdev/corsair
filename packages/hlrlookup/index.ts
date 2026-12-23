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
	hlrlookupEndpointMeta,
	hlrlookupEndpointSchemas,
	hlrlookupEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HLRLookupSchema } from './schema';

export const hlrlookupAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;

export type HLRLookupPluginOptions = {
	authType?: 'api_key';
	key?: string;
	secret?: string;
	hooks?: HLRLookupPlugin<HLRLookupPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hlrlookupEndpoints>;
};

export type HLRLookupContext = CorsairPluginContext<
	typeof HLRLookupSchema,
	HLRLookupPluginOptions,
	undefined,
	typeof hlrlookupAuthConfig
>;
export type HLRLookupBoundEndpoints = BindEndpoints<typeof hlrlookupEndpoints>;

export type HLRLookupPlugin<T extends HLRLookupPluginOptions> = CorsairPlugin<
	'hlrlookup',
	typeof HLRLookupSchema,
	typeof hlrlookupEndpoints,
	{},
	T,
	'api_key',
	typeof hlrlookupAuthConfig
>;

export { hlrlookupEndpointSchemas };

export function hlrlookup<const T extends HLRLookupPluginOptions>(
	incoming?: HLRLookupPluginOptions & T,
): HLRLookupPlugin<T>;
export function hlrlookup(
	incoming: HLRLookupPluginOptions = {},
): HLRLookupPlugin<HLRLookupPluginOptions> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? 'cautious',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hlrlookup',
		authConfig: hlrlookupAuthConfig,
		schema: HLRLookupSchema,
		options,
		hooks: options.hooks,
		endpoints: hlrlookupEndpoints,
		webhooks: {},
		endpointMeta: hlrlookupEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof hlrlookupEndpoints
		>,
		endpointSchemas: hlrlookupEndpointSchemas,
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
	hlrlookupEndpointInputSchemas,
	hlrlookupEndpointOutputSchemas,
} from './endpoints/types';
