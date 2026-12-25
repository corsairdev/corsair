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
import { ZillizSchema } from './schema';
export const zillizAuthConfig = {
	api_key: { account: ['cluster_endpoint'] as const },
} as const satisfies PluginAuthConfig;

export type ZillizPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	clusterEndpoint?: string;

	hooks?: ZillizPlugin<ZillizPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ZillizContext = CorsairPluginContext<
	typeof ZillizSchema,
	ZillizPluginOptions,
	undefined,
	typeof zillizAuthConfig
>;
export type ZillizBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ZillizPlugin<T extends ZillizPluginOptions> = CorsairPlugin<
	'zilliz',
	typeof ZillizSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof zillizAuthConfig
>;

export { endpointSchemas as zillizEndpointSchemas };
export {
	zillizEndpointInputSchemas,
	zillizEndpointOutputSchemas,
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

export function zilliz<const T extends ZillizPluginOptions>(
	incoming: ZillizPluginOptions & T = {} as ZillizPluginOptions & T,
): ZillizPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'zilliz',
		authConfig: zillizAuthConfig,
		schema: ZillizSchema,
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
			ctx: KeyBuilderContext<ZillizPluginOptions, typeof zillizAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('zilliz', 'api_key');
			const clusterEndpoint =
				(await storedValue(() => ctx.keys?.get_cluster_endpoint?.())) ??
				(fallback ? options.clusterEndpoint : undefined);
			if (!clusterEndpoint || /[^!-~]/.test(clusterEndpoint))
				throw new AuthMissingError('zilliz', 'cluster_endpoint');
			return JSON.stringify({ key, clusterEndpoint });
		},
	};
}
