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
	weatherstackEndpointMeta,
	weatherstackEndpointSchemas,
	weatherstackEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { WeatherstackSchema } from './schema';

export const weatherstackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type WeatherstackPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: WeatherstackPlugin<WeatherstackPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof weatherstackEndpoints>;
};

export type WeatherstackContext = CorsairPluginContext<
	typeof WeatherstackSchema,
	WeatherstackPluginOptions,
	undefined,
	typeof weatherstackAuthConfig
>;
export type WeatherstackBoundEndpoints = BindEndpoints<
	typeof weatherstackEndpoints
>;

export type WeatherstackPlugin<T extends WeatherstackPluginOptions> =
	CorsairPlugin<
		'weatherstack',
		typeof WeatherstackSchema,
		typeof weatherstackEndpoints,
		{},
		T,
		'api_key',
		typeof weatherstackAuthConfig
	>;

export { weatherstackEndpointSchemas };

export function weatherstack<const T extends WeatherstackPluginOptions>(
	incoming: WeatherstackPluginOptions & T = {} as WeatherstackPluginOptions & T,
): WeatherstackPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'weatherstack',
		authConfig: weatherstackAuthConfig,
		schema: WeatherstackSchema,
		options,
		hooks: options.hooks,
		endpoints: weatherstackEndpoints,
		webhooks: {},
		endpointMeta: weatherstackEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof weatherstackEndpoints
		>,
		endpointSchemas: weatherstackEndpointSchemas,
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
				WeatherstackPluginOptions,
				typeof weatherstackAuthConfig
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
				throw new AuthMissingError('weatherstack', 'api_key');
			return key;
		},
	};
}

export {
	weatherstackEndpointInputSchemas,
	weatherstackEndpointOutputSchemas,
} from './endpoints/types';
