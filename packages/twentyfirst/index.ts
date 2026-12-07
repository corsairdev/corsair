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
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { TwentyFirstSchema } from './schema';

const authType = 'api_key' as const;

export const twentyfirstAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

const webhooks = {} as const;

export type TwentyFirstPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: BaseTwentyFirstPlugin<TwentyFirstPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TwentyFirstContext = CorsairPluginContext<
	typeof TwentyFirstSchema,
	TwentyFirstPluginOptions,
	undefined,
	typeof twentyfirstAuthConfig
>;

export type TwentyFirstBoundEndpoints = BindEndpoints<typeof endpoints>;

export type BaseTwentyFirstPlugin<T extends TwentyFirstPluginOptions> =
	CorsairPlugin<
		'twentyfirst',
		typeof TwentyFirstSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof authType,
		typeof twentyfirstAuthConfig
	>;

export const twentyfirstEndpointSchemas =
	endpointSchemas satisfies RequiredPluginEndpointSchemas<typeof endpoints>;

export function twentyfirst<const T extends TwentyFirstPluginOptions>(
	incomingOptions: TwentyFirstPluginOptions &
		T = {} as TwentyFirstPluginOptions & T,
): BaseTwentyFirstPlugin<T> {
	const options = { ...incomingOptions, authType };
	return {
		id: 'twentyfirst',
		authConfig: twentyfirstAuthConfig,
		schema: TwentyFirstSchema,
		options,
		hooks: options.hooks,
		endpoints,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: twentyfirstEndpointSchemas,
		webhooks,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (
			ctx: KeyBuilderContext<
				TwentyFirstPluginOptions,
				typeof twentyfirstAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') {
				return '';
			}
			if (options.key) return options.key;
			const key = await ctx.keys.get_api_key();
			if (!key) throw new AuthMissingError('twentyfirst', authType);
			return key;
		},
	} satisfies BaseTwentyFirstPlugin<TwentyFirstPluginOptions>;
}

export * from './endpoints/types';
