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
import { TogetherAISchema } from './schema';
export const togetheraiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TogetherAIPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** TogetherAI API key. A stored account key takes precedence. */
	key?: string;
	hooks?: TogetherAIPlugin<TogetherAIPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TogetherAIContext = CorsairPluginContext<
	typeof TogetherAISchema,
	TogetherAIPluginOptions,
	undefined,
	typeof togetheraiAuthConfig
>;
export type TogetherAIBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TogetherAIPlugin<T extends TogetherAIPluginOptions> = CorsairPlugin<
	'togetherai',
	typeof TogetherAISchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof togetheraiAuthConfig
>;

export { endpointSchemas as togetheraiEndpointSchemas };
export {
	togetheraiEndpointInputSchemas,
	togetheraiEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function togetherai<const T extends TogetherAIPluginOptions>(
	incoming: TogetherAIPluginOptions & T = {} as TogetherAIPluginOptions & T,
): TogetherAIPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'togetherai',
		authConfig: togetheraiAuthConfig,
		schema: TogetherAISchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhooks: {},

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
			ctx: KeyBuilderContext<
				TogetherAIPluginOptions,
				typeof togetheraiAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('togetherai', 'api_key');
			return key;
		},
	};
}
