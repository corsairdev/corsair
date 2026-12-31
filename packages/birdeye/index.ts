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
import { BirdeyeSchema } from './schema';
export const birdeyeAuthConfig = {
	api_key: { account: ['business_number'] as const },
} as const satisfies PluginAuthConfig;

export type BirdeyePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	businessNumber?: string;

	hooks?: BirdeyePlugin<BirdeyePluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BirdeyeContext = CorsairPluginContext<
	typeof BirdeyeSchema,
	BirdeyePluginOptions,
	undefined,
	typeof birdeyeAuthConfig
>;
export type BirdeyeBoundEndpoints = BindEndpoints<typeof endpoints>;
export type BirdeyePlugin<T extends BirdeyePluginOptions> = CorsairPlugin<
	'birdeye',
	typeof BirdeyeSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof birdeyeAuthConfig
>;

export { endpointSchemas as birdeyeEndpointSchemas };
export {
	birdeyeEndpointInputSchemas,
	birdeyeEndpointOutputSchemas,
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

export function birdeye<const T extends BirdeyePluginOptions>(
	incoming: BirdeyePluginOptions & T = {} as BirdeyePluginOptions & T,
): BirdeyePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'birdeye',
		authConfig: birdeyeAuthConfig,
		schema: BirdeyeSchema,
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
			ctx: KeyBuilderContext<BirdeyePluginOptions, typeof birdeyeAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('birdeye', 'api_key');
			const businessNumber =
				(await storedValue(() => ctx.keys?.get_business_number?.())) ??
				(fallback ? options.businessNumber : undefined);
			if (!businessNumber || /[^!-~]/.test(businessNumber))
				throw new AuthMissingError('birdeye', 'business_number');
			return JSON.stringify({ key, businessNumber });
		},
	};
}
