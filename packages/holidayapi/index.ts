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
	holidayapiEndpointMeta,
	holidayapiEndpointSchemas,
	holidayapiEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HolidayAPISchema } from './schema';

export const holidayapiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HolidayAPIPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: HolidayAPIPlugin<HolidayAPIPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof holidayapiEndpoints>;
};

export type HolidayAPIContext = CorsairPluginContext<
	typeof HolidayAPISchema,
	HolidayAPIPluginOptions,
	undefined,
	typeof holidayapiAuthConfig
>;
export type HolidayAPIBoundEndpoints = BindEndpoints<
	typeof holidayapiEndpoints
>;

export type HolidayAPIPlugin<T extends HolidayAPIPluginOptions> = CorsairPlugin<
	'holidayapi',
	typeof HolidayAPISchema,
	typeof holidayapiEndpoints,
	{},
	T,
	'api_key',
	typeof holidayapiAuthConfig
>;

export { holidayapiEndpointSchemas };

export function holidayapi<const T extends HolidayAPIPluginOptions>(
	// All options are optional. The empty default needs an assertion because
	// TypeScript cannot infer the caller's literal options type T from {}.
	incoming: HolidayAPIPluginOptions & T = {} as HolidayAPIPluginOptions & T,
): HolidayAPIPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'holidayapi',
		authConfig: holidayapiAuthConfig,
		schema: HolidayAPISchema,
		options,
		hooks: options.hooks,
		endpoints: holidayapiEndpoints,
		webhooks: {},
		endpointMeta: holidayapiEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof holidayapiEndpoints
		>,
		endpointSchemas: holidayapiEndpointSchemas,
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
			ctx: KeyBuilderContext<
				HolidayAPIPluginOptions,
				typeof holidayapiAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	holidayapiEndpointInputSchemas,
	holidayapiEndpointOutputSchemas,
} from './endpoints/types';
