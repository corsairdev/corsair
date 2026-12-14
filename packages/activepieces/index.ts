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
	activepiecesEndpointMeta,
	activepiecesEndpointSchemas,
	activepiecesEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ActivepiecesSchema } from './schema';

export const activepiecesAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ActivepiecesPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: ActivepiecesPlugin<ActivepiecesPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof activepiecesEndpoints>;
};

export type ActivepiecesContext = CorsairPluginContext<
	typeof ActivepiecesSchema,
	ActivepiecesPluginOptions,
	undefined,
	typeof activepiecesAuthConfig
>;
export type ActivepiecesBoundEndpoints = BindEndpoints<
	typeof activepiecesEndpoints
>;

export type ActivepiecesPlugin<T extends ActivepiecesPluginOptions> =
	CorsairPlugin<
		'activepieces',
		typeof ActivepiecesSchema,
		typeof activepiecesEndpoints,
		{},
		T,
		'api_key',
		typeof activepiecesAuthConfig
	>;

export { activepiecesEndpointSchemas };

export function activepieces<const T extends ActivepiecesPluginOptions>(
	incoming?: ActivepiecesPluginOptions & T,
): ActivepiecesPlugin<T>;
export function activepieces(
	incoming: ActivepiecesPluginOptions = {},
): ActivepiecesPlugin<ActivepiecesPluginOptions> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'activepieces',
		authConfig: activepiecesAuthConfig,
		schema: ActivepiecesSchema,
		options,
		hooks: options.hooks,
		endpoints: activepiecesEndpoints,
		webhooks: {},
		endpointMeta: activepiecesEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof activepiecesEndpoints
		>,
		endpointSchemas: activepiecesEndpointSchemas,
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
	activepiecesEndpointInputSchemas,
	activepiecesEndpointOutputSchemas,
} from './endpoints/types';
