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
	runwayEndpointMeta,
	runwayEndpointSchemas,
	runwayEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { RunwaySchema } from './schema';

export const runwayAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type RunwayPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	hooks?: RunwayPlugin<RunwayPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof runwayEndpoints>;
};

export type RunwayContext = CorsairPluginContext<
	typeof RunwaySchema,
	RunwayPluginOptions,
	undefined,
	typeof runwayAuthConfig
>;
export type RunwayBoundEndpoints = BindEndpoints<typeof runwayEndpoints>;

export type RunwayPlugin<T extends RunwayPluginOptions> = CorsairPlugin<
	'runway',
	typeof RunwaySchema,
	typeof runwayEndpoints,
	{},
	T,
	'api_key',
	typeof runwayAuthConfig
>;

export { runwayEndpointSchemas };

export function runway<const T extends RunwayPluginOptions>(
	incoming: RunwayPluginOptions & T = {} as RunwayPluginOptions & T,
): RunwayPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'runway',
		authConfig: runwayAuthConfig,
		schema: RunwaySchema,
		options,
		hooks: options.hooks,
		endpoints: runwayEndpoints,
		webhooks: {},
		endpointMeta: runwayEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof runwayEndpoints
		>,
		endpointSchemas: runwayEndpointSchemas,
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
			ctx: KeyBuilderContext<RunwayPluginOptions, typeof runwayAuthConfig>,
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
				throw new AuthMissingError('runway', 'api_key');
			return key;
		},
	};
}
export {
	runwayEndpointInputSchemas,
	runwayEndpointOutputSchemas,
} from './endpoints/types';
