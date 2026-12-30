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
import { SwoogoSchema } from './schema';

export const swoogoAuthConfig = {
	api_key: { account: ['consumer_key', 'consumer_secret'] as const },
} as const satisfies PluginAuthConfig;

export type SwoogoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	consumerKey?: string;
	consumerSecret?: string;
	hooks?: SwoogoPlugin<SwoogoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SwoogoContext = CorsairPluginContext<
	typeof SwoogoSchema,
	SwoogoPluginOptions,
	undefined,
	typeof swoogoAuthConfig
>;
export type SwoogoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SwoogoPlugin<T extends SwoogoPluginOptions> = CorsairPlugin<
	'swoogo',
	typeof SwoogoSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof swoogoAuthConfig
>;

export { endpointSchemas as swoogoEndpointSchemas };
export {
	swoogoEndpointInputSchemas,
	swoogoEndpointOutputSchemas,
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

export function swoogo<const T extends SwoogoPluginOptions>(
	incoming: SwoogoPluginOptions & T = {} as SwoogoPluginOptions & T,
): SwoogoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'swoogo',
		authConfig: swoogoAuthConfig,
		schema: SwoogoSchema,
		options,
		hooks: options.hooks,
		endpoints,

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
			ctx: KeyBuilderContext<SwoogoPluginOptions, typeof swoogoAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const consumerKey =
				(await storedValue(() => ctx.keys?.get_consumer_key?.())) ??
				(fallback ? options.consumerKey : undefined);
			if (!consumerKey || /[^!-~]/.test(consumerKey))
				throw new AuthMissingError('swoogo', 'consumer_key');
			const consumerSecret =
				(await storedValue(() => ctx.keys?.get_consumer_secret?.())) ??
				(fallback ? options.consumerSecret : undefined);
			if (!consumerSecret || /[^!-~]/.test(consumerSecret))
				throw new AuthMissingError('swoogo', 'consumer_secret');
			return JSON.stringify({ consumerKey, consumerSecret });
		},
	};
}
