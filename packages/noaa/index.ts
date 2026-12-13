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
	noaaEndpointMeta,
	noaaEndpointSchemas,
	noaaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { NOAASchema } from './schema';

export const noaaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type NOAAPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: NOAAPlugin<NOAAPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof noaaEndpoints>;
};

export type NOAAContext = CorsairPluginContext<
	typeof NOAASchema,
	NOAAPluginOptions,
	undefined,
	typeof noaaAuthConfig
>;
export type NOAABoundEndpoints = BindEndpoints<typeof noaaEndpoints>;

export type NOAAPlugin<T extends NOAAPluginOptions> = CorsairPlugin<
	'noaa',
	typeof NOAASchema,
	typeof noaaEndpoints,
	{},
	T,
	'api_key',
	typeof noaaAuthConfig
>;

export { noaaEndpointSchemas };

export function noaa<const T extends NOAAPluginOptions>(
	incoming: NOAAPluginOptions & T = {} as NOAAPluginOptions & T,
): NOAAPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'noaa',
		authConfig: noaaAuthConfig,
		schema: NOAASchema,
		options,
		hooks: options.hooks,
		endpoints: noaaEndpoints,
		webhooks: {},
		endpointMeta: noaaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof noaaEndpoints
		>,
		endpointSchemas: noaaEndpointSchemas,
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
			ctx: KeyBuilderContext<NOAAPluginOptions, typeof noaaAuthConfig>,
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
				throw new AuthMissingError('noaa', 'api_key');
			return key;
		},
	};
}

export {
	noaaEndpointInputSchemas,
	noaaEndpointOutputSchemas,
} from './endpoints/types';
