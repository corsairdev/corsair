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
	goveeEndpointMeta,
	goveeEndpointSchemas,
	goveeEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GoveeSchema } from './schema';

export const goveeAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type GoveePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: GoveePlugin<GoveePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof goveeEndpoints>;
};

export type GoveeContext = CorsairPluginContext<
	typeof GoveeSchema,
	GoveePluginOptions,
	undefined,
	typeof goveeAuthConfig
>;
export type GoveeBoundEndpoints = BindEndpoints<typeof goveeEndpoints>;

export type GoveePlugin<T extends GoveePluginOptions> = CorsairPlugin<
	'govee',
	typeof GoveeSchema,
	typeof goveeEndpoints,
	{},
	T,
	'api_key',
	typeof goveeAuthConfig
>;

export { goveeEndpointSchemas };

export function govee<const T extends GoveePluginOptions>(
	incoming: GoveePluginOptions & T = {} as GoveePluginOptions & T,
): GoveePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'govee',
		authConfig: goveeAuthConfig,

		schema: GoveeSchema,
		options,
		hooks: options.hooks,
		endpoints: goveeEndpoints,
		webhooks: {},
		endpointMeta: goveeEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof goveeEndpoints
		>,
		endpointSchemas: goveeEndpointSchemas,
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
			ctx: KeyBuilderContext<GoveePluginOptions, typeof goveeAuthConfig>,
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
				throw new AuthMissingError('govee', 'api_key');
			return key;
		},
	};
}
export {
	goveeEndpointInputSchemas,
	goveeEndpointOutputSchemas,
} from './endpoints/types';
