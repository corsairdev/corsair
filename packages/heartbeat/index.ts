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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { HeartbeatSchema } from './schema';
export const heartbeatAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type HeartbeatPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: HeartbeatPlugin<HeartbeatPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HeartbeatContext = CorsairPluginContext<
	typeof HeartbeatSchema,
	HeartbeatPluginOptions,
	undefined,
	typeof heartbeatAuthConfig
>;
export type HeartbeatBoundEndpoints = BindEndpoints<typeof endpoints>;
export type HeartbeatPlugin<T extends HeartbeatPluginOptions> = CorsairPlugin<
	'heartbeat',
	typeof HeartbeatSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof heartbeatAuthConfig
>;

export { endpointSchemas as heartbeatEndpointSchemas };
export {
	heartbeatEndpointInputSchemas,
	heartbeatEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function heartbeat<const T extends HeartbeatPluginOptions>(
	incoming: HeartbeatPluginOptions & T = {} as HeartbeatPluginOptions & T,
): HeartbeatPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'heartbeat',
		authConfig: heartbeatAuthConfig,
		schema: HeartbeatSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
				HeartbeatPluginOptions,
				typeof heartbeatAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('heartbeat', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
