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
	rocketadminEndpointMeta,
	rocketadminEndpointSchemas,
	rocketadminEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { RocketadminSchema } from './schema';

export const rocketadminAuthConfig = {
	api_key: { account: ['base_url', 'master_password'] as const },
} as const satisfies PluginAuthConfig;

export type RocketadminPluginOptions = {
	authType?: 'api_key';
	/** A Rocketadmin API key. */
	key?: string;
	/** HTTPS dashboard base URL for the default tenant; includes any deployment path prefix. */
	baseUrl?: string;
	/** Master password for encrypted connections on the default tenant. */
	masterPassword?: string;
	hooks?: RocketadminPlugin<RocketadminPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof rocketadminEndpoints>;
};

export type RocketadminContext = CorsairPluginContext<
	typeof RocketadminSchema,
	RocketadminPluginOptions,
	undefined,
	typeof rocketadminAuthConfig
>;
export type RocketadminBoundEndpoints = BindEndpoints<
	typeof rocketadminEndpoints
>;

export type RocketadminPlugin<T extends RocketadminPluginOptions> =
	CorsairPlugin<
		'rocketadmin',
		typeof RocketadminSchema,
		typeof rocketadminEndpoints,
		{},
		T,
		'api_key',
		typeof rocketadminAuthConfig
	>;

export { rocketadminEndpointSchemas };

export function rocketadmin<const T extends RocketadminPluginOptions>(
	incoming: RocketadminPluginOptions & T = {} as RocketadminPluginOptions & T,
): RocketadminPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'rocketadmin',
		authConfig: rocketadminAuthConfig,
		schema: RocketadminSchema,
		options,
		hooks: options.hooks,
		endpoints: rocketadminEndpoints,
		webhooks: {},
		endpointMeta: rocketadminEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof rocketadminEndpoints
		>,
		endpointSchemas: rocketadminEndpointSchemas,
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
				RocketadminPluginOptions,
				typeof rocketadminAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('rocketadmin', 'api_key');
			return key;
		},
	};
}

export {
	rocketadminEndpointInputSchemas,
	rocketadminEndpointOutputSchemas,
} from './endpoints/types';
