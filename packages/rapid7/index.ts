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
	rapid7EndpointMeta,
	rapid7EndpointSchemas,
	rapid7Endpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { Rapid7Schema } from './schema';

export const rapid7AuthConfig = {
	api_key: { account: ['region'] as const },
} as const satisfies PluginAuthConfig;

export type Rapid7PluginOptions = {
	authType?: 'api_key';
	/** Credentials for the implicit default account only. */
	key?: string;
	region?: string;
	hooks?: Rapid7Plugin<Rapid7PluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof rapid7Endpoints>;
};

export type Rapid7Context = CorsairPluginContext<
	typeof Rapid7Schema,
	Rapid7PluginOptions,
	undefined,
	typeof rapid7AuthConfig
>;
export type Rapid7BoundEndpoints = BindEndpoints<typeof rapid7Endpoints>;

export type Rapid7Plugin<T extends Rapid7PluginOptions> = CorsairPlugin<
	'rapid7',
	typeof Rapid7Schema,
	typeof rapid7Endpoints,
	{},
	T,
	'api_key',
	typeof rapid7AuthConfig
>;

export { rapid7EndpointSchemas };

export function rapid7<const T extends Rapid7PluginOptions>(
	incoming: Rapid7PluginOptions & T = {} as Rapid7PluginOptions & T,
): Rapid7Plugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'rapid7',
		authConfig: rapid7AuthConfig,
		schema: Rapid7Schema,
		options,
		hooks: options.hooks,
		endpoints: rapid7Endpoints,
		webhooks: {},
		endpointMeta: rapid7EndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof rapid7Endpoints
		>,
		endpointSchemas: rapid7EndpointSchemas,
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
			ctx: KeyBuilderContext<Rapid7PluginOptions, typeof rapid7AuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_region?.()),
			]);
			const values =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				saved.every((v) => !v)
					? [options.key, options.region]
					: saved;
			if (values.some((v) => !v || !/^[!-~]+$/.test(v)))
				throw new AuthMissingError('rapid7', 'api_key');
			return values.join('\n');
		},
	};
}
export {
	rapid7EndpointInputSchemas,
	rapid7EndpointOutputSchemas,
} from './endpoints/types';
