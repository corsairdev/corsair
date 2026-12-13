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
	docupotionEndpointMeta,
	docupotionEndpointSchemas,
	docupotionEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DocuPotionSchema } from './schema';

export const docupotionAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DocuPotionPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: DocuPotionPlugin<DocuPotionPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof docupotionEndpoints>;
};

export type DocuPotionContext = CorsairPluginContext<
	typeof DocuPotionSchema,
	DocuPotionPluginOptions,
	undefined,
	typeof docupotionAuthConfig
>;
export type DocuPotionBoundEndpoints = BindEndpoints<
	typeof docupotionEndpoints
>;

export type DocuPotionPlugin<T extends DocuPotionPluginOptions> = CorsairPlugin<
	'docupotion',
	typeof DocuPotionSchema,
	typeof docupotionEndpoints,
	{},
	T,
	'api_key',
	typeof docupotionAuthConfig
>;

export { docupotionEndpointSchemas };

// All plugin options are optional. TypeScript cannot infer the caller’s narrower
// option type from an omitted argument, so only the empty default needs a cast.
export function docupotion<const T extends DocuPotionPluginOptions>(
	incoming: DocuPotionPluginOptions & T = {} as DocuPotionPluginOptions & T,
): DocuPotionPlugin<T> {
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
		id: 'docupotion',
		authConfig: docupotionAuthConfig,
		schema: DocuPotionSchema,
		options,
		hooks: options.hooks,
		endpoints: docupotionEndpoints,
		webhooks: {},
		endpointMeta: docupotionEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof docupotionEndpoints
		>,
		endpointSchemas: docupotionEndpointSchemas,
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
	docupotionEndpointInputSchemas,
	docupotionEndpointOutputSchemas,
} from './endpoints/types';
