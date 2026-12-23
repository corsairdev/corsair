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
import { MireyeSchema } from './schema';

const authType = 'api_key' as const;

export const mireyeAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

const webhooks = {} as const;

export type MireyePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: BaseMireyePlugin<MireyePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MireyeContext = CorsairPluginContext<
	typeof MireyeSchema,
	MireyePluginOptions,
	undefined,
	typeof mireyeAuthConfig
>;

export type MireyeBoundEndpoints = BindEndpoints<typeof endpoints>;

export type BaseMireyePlugin<T extends MireyePluginOptions> = CorsairPlugin<
	'mireye',
	typeof MireyeSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof authType,
	typeof mireyeAuthConfig
>;

export const mireyeEndpointSchemas =
	endpointSchemas satisfies RequiredPluginEndpointSchemas<typeof endpoints>;

export function mireye<const T extends MireyePluginOptions>(
	incomingOptions: MireyePluginOptions & T = {} as MireyePluginOptions & T,
): BaseMireyePlugin<T> {
	const options = { ...incomingOptions, authType };
	return {
		id: 'mireye',
		authConfig: mireyeAuthConfig,
		schema: MireyeSchema,
		options,
		hooks: options.hooks,
		endpoints,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: mireyeEndpointSchemas,
		webhooks,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (
			ctx: KeyBuilderContext<MireyePluginOptions, typeof mireyeAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint' || ctx.meteredOperationId === 'fields.list') {
				return '';
			}
			if (options.key) return options.key;
			const key = await ctx.keys.get_api_key();
			if (!key) throw new AuthMissingError('mireye', authType);
			return key;
		},
	} satisfies BaseMireyePlugin<MireyePluginOptions>;
}

export * from './endpoints/types';
