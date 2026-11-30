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
import { HeyPocketSchema } from './schema';

const authType = 'api_key' as const;

export const heypocketAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

const webhooks = {} as const;

export type HeyPocketPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: BaseHeyPocketPlugin<HeyPocketPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HeyPocketContext = CorsairPluginContext<
	typeof HeyPocketSchema,
	HeyPocketPluginOptions,
	undefined,
	typeof heypocketAuthConfig
>;

export type HeyPocketBoundEndpoints = BindEndpoints<typeof endpoints>;

export type BaseHeyPocketPlugin<T extends HeyPocketPluginOptions> =
	CorsairPlugin<
		'heypocket',
		typeof HeyPocketSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof authType,
		typeof heypocketAuthConfig
	>;

export const heypocketEndpointSchemas =
	endpointSchemas satisfies RequiredPluginEndpointSchemas<typeof endpoints>;

export function heypocket<const T extends HeyPocketPluginOptions>(
	incomingOptions: HeyPocketPluginOptions & T = {} as HeyPocketPluginOptions &
		T,
): BaseHeyPocketPlugin<T> {
	const options = { ...incomingOptions, authType };
	return {
		id: 'heypocket',
		authConfig: heypocketAuthConfig,
		schema: HeyPocketSchema,
		options,
		hooks: options.hooks,
		endpoints,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: heypocketEndpointSchemas,
		webhooks,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (
			ctx: KeyBuilderContext<
				HeyPocketPluginOptions,
				typeof heypocketAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') {
				return '';
			}
			if (options.key) return options.key;
			const key = await ctx.keys.get_api_key();
			if (!key) throw new AuthMissingError('heypocket', authType);
			return key;
		},
	} satisfies BaseHeyPocketPlugin<HeyPocketPluginOptions>;
}

export * from './endpoints/types';
