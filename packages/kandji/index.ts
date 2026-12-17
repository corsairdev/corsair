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
	kandjiEndpointMeta,
	kandjiEndpointSchemas,
	kandjiEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { KandjiSchema } from './schema';

export const kandjiAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type KandjiPluginOptions = {
	authType?: 'api_key';
	/** Credentials for the implicit default account only. */
	key?: string;
	baseUrl?: string;
	hooks?: KandjiPlugin<KandjiPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kandjiEndpoints>;
};

export type KandjiContext = CorsairPluginContext<
	typeof KandjiSchema,
	KandjiPluginOptions,
	undefined,
	typeof kandjiAuthConfig
>;
export type KandjiBoundEndpoints = BindEndpoints<typeof kandjiEndpoints>;

export type KandjiPlugin<T extends KandjiPluginOptions> = CorsairPlugin<
	'kandji',
	typeof KandjiSchema,
	typeof kandjiEndpoints,
	{},
	T,
	'api_key',
	typeof kandjiAuthConfig
>;

export { kandjiEndpointSchemas };

export function kandji<const T extends KandjiPluginOptions>(
	incoming: KandjiPluginOptions & T = {} as KandjiPluginOptions & T,
): KandjiPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'kandji',
		authConfig: kandjiAuthConfig,
		schema: KandjiSchema,
		options,
		hooks: options.hooks,
		endpoints: kandjiEndpoints,
		webhooks: {},
		endpointMeta: kandjiEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof kandjiEndpoints
		>,
		endpointSchemas: kandjiEndpointSchemas,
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
			ctx: KeyBuilderContext<KandjiPluginOptions, typeof kandjiAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_base_url?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [options.key, options.baseUrl];
			const values = saved.map(
				(value, index) => value ?? (fallback ? optionValues[index] : undefined),
			);
			if (values.some((v) => !v || !/^[!-~]+$/.test(v)))
				throw new AuthMissingError('kandji', 'api_key');
			return values.join('\n');
		},
	};
}
export {
	kandjiEndpointInputSchemas,
	kandjiEndpointOutputSchemas,
} from './endpoints/types';
