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
import { storedValue } from './client';
import {
	greynoiseEndpointMeta,
	greynoiseEndpointSchemas,
	greynoiseEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GreyNoiseSchema } from './schema';

export const greynoiseAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type GreyNoisePluginOptions = {
	authType?: 'api_key';
	/** Credentials for the implicit default account only. */
	key?: string;
	hooks?: GreyNoisePlugin<GreyNoisePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof greynoiseEndpoints>;
};

export type GreyNoiseContext = CorsairPluginContext<
	typeof GreyNoiseSchema,
	GreyNoisePluginOptions,
	undefined,
	typeof greynoiseAuthConfig
>;
export type GreyNoiseBoundEndpoints = BindEndpoints<typeof greynoiseEndpoints>;

export type GreyNoisePlugin<T extends GreyNoisePluginOptions> = CorsairPlugin<
	'greynoise',
	typeof GreyNoiseSchema,
	typeof greynoiseEndpoints,
	{},
	T,
	'api_key',
	typeof greynoiseAuthConfig
>;

export { greynoiseEndpointSchemas };

export function greynoise<const T extends GreyNoisePluginOptions>(
	incoming: GreyNoisePluginOptions & T = {} as GreyNoisePluginOptions & T,
): GreyNoisePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'greynoise',
		authConfig: greynoiseAuthConfig,
		schema: GreyNoiseSchema,
		options,
		hooks: options.hooks,
		endpoints: greynoiseEndpoints,
		webhooks: {},
		endpointMeta: greynoiseEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof greynoiseEndpoints
		>,
		endpointSchemas: greynoiseEndpointSchemas,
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
				GreyNoisePluginOptions,
				typeof greynoiseAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const key = saved ?? (fallback ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('greynoise', 'api_key');
			return key;
		},
	};
}
export {
	greynoiseEndpointInputSchemas,
	greynoiseEndpointOutputSchemas,
} from './endpoints/types';
