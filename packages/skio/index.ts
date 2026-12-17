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
	skioEndpointMeta,
	skioEndpointSchemas,
	skioEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SkioSchema } from './schema';

export const skioAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SkioPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	hooks?: SkioPlugin<SkioPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof skioEndpoints>;
};

export type SkioContext = CorsairPluginContext<
	typeof SkioSchema,
	SkioPluginOptions,
	undefined,
	typeof skioAuthConfig
>;
export type SkioBoundEndpoints = BindEndpoints<typeof skioEndpoints>;

export type SkioPlugin<T extends SkioPluginOptions> = CorsairPlugin<
	'skio',
	typeof SkioSchema,
	typeof skioEndpoints,
	{},
	T,
	'api_key',
	typeof skioAuthConfig
>;

export { skioEndpointSchemas };

export function skio<const T extends SkioPluginOptions>(
	incoming: SkioPluginOptions & T = {} as SkioPluginOptions & T,
): SkioPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'skio',
		authConfig: skioAuthConfig,
		schema: SkioSchema,
		options,
		hooks: options.hooks,
		endpoints: skioEndpoints,
		webhooks: {},
		endpointMeta: skioEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof skioEndpoints
		>,
		endpointSchemas: skioEndpointSchemas,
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
			ctx: KeyBuilderContext<SkioPluginOptions, typeof skioAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('skio', 'api_key');
			return key;
		},
	};
}
export {
	skioEndpointInputSchemas,
	skioEndpointOutputSchemas,
} from './endpoints/types';
