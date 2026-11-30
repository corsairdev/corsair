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
import { BasetenSchema } from './schema';

const authType = 'api_key' as const;

export const basetenAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

const webhooks = {} as const;

export type BasetenPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: BaseBasetenPlugin<BasetenPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BasetenContext = CorsairPluginContext<
	typeof BasetenSchema,
	BasetenPluginOptions,
	undefined,
	typeof basetenAuthConfig
>;

export type BasetenBoundEndpoints = BindEndpoints<typeof endpoints>;

export type BaseBasetenPlugin<T extends BasetenPluginOptions> = CorsairPlugin<
	'baseten',
	typeof BasetenSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof authType,
	typeof basetenAuthConfig
>;

export const basetenEndpointSchemas =
	endpointSchemas satisfies RequiredPluginEndpointSchemas<typeof endpoints>;

export function baseten<const T extends BasetenPluginOptions>(
	incomingOptions: BasetenPluginOptions & T = {} as BasetenPluginOptions & T,
): BaseBasetenPlugin<T> {
	const options = { ...incomingOptions, authType };
	return {
		id: 'baseten',
		authConfig: basetenAuthConfig,
		schema: BasetenSchema,
		options,
		hooks: options.hooks,
		endpoints,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: basetenEndpointSchemas,
		webhooks,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (
			ctx: KeyBuilderContext<BasetenPluginOptions, typeof basetenAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') {
				return '';
			}
			if (options.key) return options.key;
			const key = await ctx.keys.get_api_key();
			if (!key) throw new AuthMissingError('baseten', authType);
			return key;
		},
	} satisfies BaseBasetenPlugin<BasetenPluginOptions>;
}

export * from './endpoints/types';
