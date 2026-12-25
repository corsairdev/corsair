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
	usgsWaterEndpointMeta,
	usgsWaterEndpointSchemas,
	usgsWaterEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { UsgsWaterSchema } from './schema';

export { usgsWaterEndpointMeta, usgsWaterEndpointSchemas };
export type {
	UsgsWaterEndpointInputs,
	UsgsWaterEndpointOutputs,
} from './endpoints';
export {
	usgsWaterEndpointInputSchemas,
	usgsWaterEndpointOutputSchemas,
} from './endpoints/types';

export const usgsWaterAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type UsgsWaterPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A free USGS API key. Calls work without one, with a lower hourly limit for each IP address. */
	key?: string;
	hooks?: UsgsWaterPlugin<UsgsWaterPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof usgsWaterEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type UsgsWaterContext = CorsairPluginContext<
	typeof UsgsWaterSchema,
	UsgsWaterPluginOptions,
	undefined,
	typeof usgsWaterAuthConfig
>;
export type UsgsWaterBoundEndpoints = BindEndpoints<typeof usgsWaterEndpoints>;
export type UsgsWaterPlugin<T extends UsgsWaterPluginOptions> = CorsairPlugin<
	'usgswater',
	typeof UsgsWaterSchema,
	typeof usgsWaterEndpoints,
	{},
	T,
	'api_key',
	typeof usgsWaterAuthConfig
>;

export function usgswater<const T extends UsgsWaterPluginOptions>(
	// Without options T is inferred as {}, which every caller may pass. TypeScript cannot check a default against T.
	incoming: UsgsWaterPluginOptions & T = {} as UsgsWaterPluginOptions & T,
): UsgsWaterPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'usgswater',
		authConfig: usgsWaterAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<
				UsgsWaterPluginOptions,
				typeof usgsWaterAuthConfig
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
			// The option is for the default account only. A named account never borrows it.
			const isDefault =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const key = saved ?? (isDefault ? options.key : undefined);
			// No key is fine. USGS then counts requests by IP address.
			if (key == null) return '';
			if (!/^[!-~]+$/.test(key))
				throw new AuthMissingError('usgswater', 'api_key');
			return key;
		},
		schema: UsgsWaterSchema,
		options,
		hooks: options.hooks,
		endpoints: usgsWaterEndpoints,
		webhooks: {},
		endpointSchemas: usgsWaterEndpointSchemas,
		endpointMeta: usgsWaterEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof usgsWaterEndpoints
		>,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
	};
}
