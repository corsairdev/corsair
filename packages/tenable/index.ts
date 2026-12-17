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
	tenableEndpointMeta,
	tenableEndpointSchemas,
	tenableEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TenableSchema } from './schema';

export const tenableAuthConfig = {
	api_key: { account: ['access_key'] as const },
} as const satisfies PluginAuthConfig;

export type TenablePluginOptions = {
	authType?: 'api_key';
	/** Credentials for the implicit default account only. */
	key?: string;
	accessKey?: string;
	hooks?: TenablePlugin<TenablePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tenableEndpoints>;
};

export type TenableContext = CorsairPluginContext<
	typeof TenableSchema,
	TenablePluginOptions,
	undefined,
	typeof tenableAuthConfig
>;
export type TenableBoundEndpoints = BindEndpoints<typeof tenableEndpoints>;

export type TenablePlugin<T extends TenablePluginOptions> = CorsairPlugin<
	'tenable',
	typeof TenableSchema,
	typeof tenableEndpoints,
	{},
	T,
	'api_key',
	typeof tenableAuthConfig
>;

export { tenableEndpointSchemas };

export function tenable<const T extends TenablePluginOptions>(
	incoming: TenablePluginOptions & T = {} as TenablePluginOptions & T,
): TenablePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'tenable',
		authConfig: tenableAuthConfig,
		schema: TenableSchema,
		options,
		hooks: options.hooks,
		endpoints: tenableEndpoints,
		webhooks: {},
		endpointMeta: tenableEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof tenableEndpoints
		>,
		endpointSchemas: tenableEndpointSchemas,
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
			ctx: KeyBuilderContext<TenablePluginOptions, typeof tenableAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_access_key?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [options.key, options.accessKey];
			const values = saved.map(
				(value, index) => value ?? (fallback ? optionValues[index] : undefined),
			);
			if (values.some((v) => !v || !/^[!-~]+$/.test(v)))
				throw new AuthMissingError('tenable', 'api_key');
			return values.join('\n');
		},
	};
}
export {
	tenableEndpointInputSchemas,
	tenableEndpointOutputSchemas,
} from './endpoints/types';
