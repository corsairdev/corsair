import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';

import {
	lifxEndpointMeta,
	lifxEndpointSchemas,
	lifxEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LifxSchema } from './schema';

export const lifxAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type LifxPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: LifxPlugin<LifxPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof lifxEndpoints>;
};

export type LifxContext = CorsairPluginContext<
	typeof LifxSchema,
	LifxPluginOptions,
	undefined,
	typeof lifxAuthConfig
>;
export type LifxBoundEndpoints = BindEndpoints<typeof lifxEndpoints>;

export type LifxPlugin<T extends LifxPluginOptions> = CorsairPlugin<
	'lifx',
	typeof LifxSchema,
	typeof lifxEndpoints,
	{},
	T,
	'api_key',
	typeof lifxAuthConfig
>;

export { lifxEndpointSchemas };

export function lifx<const T extends LifxPluginOptions>(
	incoming: LifxPluginOptions & T = {} as LifxPluginOptions & T,
): LifxPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'lifx',
		authConfig: lifxAuthConfig,

		schema: LifxSchema,
		options,
		hooks: options.hooks,
		endpoints: lifxEndpoints,
		webhooks: {},
		endpointMeta: lifxEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof lifxEndpoints
		>,
		endpointSchemas: lifxEndpointSchemas,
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
			ctx: KeyBuilderContext<LifxPluginOptions, typeof lifxAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;

			let stored: string | null | undefined;
			try {
				stored = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const key = stored ?? (fallback ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('lifx', 'api_key');
			return key;
		},
	};
}
export {
	lifxEndpointInputSchemas,
	lifxEndpointOutputSchemas,
} from './endpoints/types';
