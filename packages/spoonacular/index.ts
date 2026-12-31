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
import {
	spoonacularEndpointMeta,
	spoonacularEndpointSchemas,
	spoonacularEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SpoonacularSchema } from './schema';

export { spoonacularEndpointMeta, spoonacularEndpointSchemas };
export type {
	SpoonacularEndpointInputs,
	SpoonacularEndpointOutputs,
} from './endpoints';
export {
	spoonacularEndpointInputSchemas,
	spoonacularEndpointOutputSchemas,
} from './endpoints/types';

export const spoonacularAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type SpoonacularPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An API key of spoonacular, from your profile at spoonacular.com/food-api/console. */
	key?: string;
	hooks?: SpoonacularPlugin<SpoonacularPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof spoonacularEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type SpoonacularContext = CorsairPluginContext<
	typeof SpoonacularSchema,
	SpoonacularPluginOptions,
	undefined,
	typeof spoonacularAuthConfig
>;
export type SpoonacularBoundEndpoints = BindEndpoints<
	typeof spoonacularEndpoints
>;
export type SpoonacularPlugin<T extends SpoonacularPluginOptions> =
	CorsairPlugin<
		'spoonacular',
		typeof SpoonacularSchema,
		typeof spoonacularEndpoints,
		{},
		T,
		'api_key',
		typeof spoonacularAuthConfig
	>;

export function spoonacular<const T extends SpoonacularPluginOptions>(
	incoming: SpoonacularPluginOptions & T = {} as SpoonacularPluginOptions & T,
): SpoonacularPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'spoonacular',
		authConfig: spoonacularAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<
				SpoonacularPluginOptions,
				typeof spoonacularAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// The option is for the default account only. A named account never borrows it.
			const isDefault =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const key = saved ?? (isDefault ? options.key : undefined);
			if (!key || !/^[\w-]{8,200}$/.test(key))
				throw new AuthMissingError('spoonacular', 'api_key');
			return key;
		},
		schema: SpoonacularSchema,
		options,
		hooks: options.hooks,
		endpoints: spoonacularEndpoints,
		webhooks: {},
		endpointSchemas: spoonacularEndpointSchemas,
		endpointMeta: spoonacularEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof spoonacularEndpoints
		>,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
	};
}
