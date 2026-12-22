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
import { StabilityAISchema } from './schema';
export const stabilityAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type StabilityAIPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** StabilityAI API key. A stored account key takes precedence. */
	key?: string;
	hooks?: StabilityAIPlugin<StabilityAIPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type StabilityAIContext = CorsairPluginContext<
	typeof StabilityAISchema,
	StabilityAIPluginOptions,
	undefined,
	typeof stabilityAuthConfig
>;
export type StabilityAIBoundEndpoints = BindEndpoints<typeof endpoints>;
export type StabilityAIPlugin<T extends StabilityAIPluginOptions> =
	CorsairPlugin<
		'stability',
		typeof StabilityAISchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof stabilityAuthConfig
	>;

export { endpointSchemas as stabilityEndpointSchemas };
export {
	stabilityEndpointInputSchemas,
	stabilityEndpointOutputSchemas,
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

export function stability<const T extends StabilityAIPluginOptions>(
	incoming: StabilityAIPluginOptions & T = {} as StabilityAIPluginOptions & T,
): StabilityAIPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'stability',
		authConfig: stabilityAuthConfig,
		schema: StabilityAISchema,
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
				StabilityAIPluginOptions,
				typeof stabilityAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('stability', 'api_key');
			return key;
		},
	};
}
