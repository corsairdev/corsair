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
import { connection, storedValue } from './client';
import {
	heapEndpointMeta,
	heapEndpointSchemas,
	heapEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HeapSchema } from './schema';

export const heapAuthConfig = {
	api_key: { account: ['region', 'deletion_key'] as const },
} as const satisfies PluginAuthConfig;

export type HeapPluginOptions = {
	authType?: 'api_key';
	key?: string;
	region?: string;
	deletionKey?: string;
	hooks?: HeapPlugin<HeapPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof heapEndpoints>;
};

export type HeapContext = CorsairPluginContext<
	typeof HeapSchema,
	HeapPluginOptions,
	undefined,
	typeof heapAuthConfig
>;
export type HeapBoundEndpoints = BindEndpoints<typeof heapEndpoints>;

export type HeapPlugin<T extends HeapPluginOptions> = CorsairPlugin<
	'heap',
	typeof HeapSchema,
	typeof heapEndpoints,
	{},
	T,
	'api_key',
	typeof heapAuthConfig
>;

export { heapEndpointSchemas };

export function heap<const T extends HeapPluginOptions>(
	incoming: HeapPluginOptions & T = {} as HeapPluginOptions & T,
): HeapPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'heap',
		authConfig: heapAuthConfig,
		schema: HeapSchema,
		options,
		hooks: options.hooks,
		endpoints: heapEndpoints,
		webhooks: {},
		endpointMeta: heapEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof heapEndpoints
		>,
		endpointSchemas: heapEndpointSchemas,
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
			ctx: KeyBuilderContext<HeapPluginOptions, typeof heapAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [key, region, deletionKey] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_region?.()),
				storedValue(() => ctx.keys?.get_deletion_key?.()),
			]);
			const useDefaults =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const parsed = connection.safeParse({
				key: key ?? (useDefaults ? options.key : undefined),
				region: region ?? (useDefaults ? options.region : undefined),
				deletionKey:
					deletionKey ?? (useDefaults ? options.deletionKey : undefined),
			});
			if (!parsed.success) throw new AuthMissingError('heap', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	heapEndpointInputSchemas,
	heapEndpointOutputSchemas,
} from './endpoints/types';
