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
import { AuthMissingError } from 'corsair/core';

import {
	weatherapiEndpointMeta,
	weatherapiEndpointSchemas,
	weatherapiEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { WeatherAPISchema } from './schema';

export const weatherapiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type WeatherAPIPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: WeatherAPIPlugin<WeatherAPIPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof weatherapiEndpoints>;
};

export type WeatherAPIContext = CorsairPluginContext<
	typeof WeatherAPISchema,
	WeatherAPIPluginOptions,
	undefined,
	typeof weatherapiAuthConfig
>;
export type WeatherAPIBoundEndpoints = BindEndpoints<
	typeof weatherapiEndpoints
>;

export type WeatherAPIPlugin<T extends WeatherAPIPluginOptions> = CorsairPlugin<
	'weatherapi',
	typeof WeatherAPISchema,
	typeof weatherapiEndpoints,
	{},
	T,
	'api_key',
	typeof weatherapiAuthConfig
>;

export { weatherapiEndpointSchemas };

export function weatherapi<const T extends WeatherAPIPluginOptions>(
	incoming: WeatherAPIPluginOptions & T = {} as WeatherAPIPluginOptions & T,
): WeatherAPIPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'weatherapi',
		authConfig: weatherapiAuthConfig,
		schema: WeatherAPISchema,
		options,
		hooks: options.hooks,
		endpoints: weatherapiEndpoints,
		webhooks: {},
		endpointMeta: weatherapiEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof weatherapiEndpoints
		>,
		endpointSchemas: weatherapiEndpointSchemas,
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
				WeatherAPIPluginOptions,
				typeof weatherapiAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('weatherapi', 'api_key');
			return key;
		},
	};
}

export {
	weatherapiEndpointInputSchemas,
	weatherapiEndpointOutputSchemas,
} from './endpoints/types';
