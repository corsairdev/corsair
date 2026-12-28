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
import { SciSpaceSchema } from './schema';

export const scispaceAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SciSpacePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: SciSpacePlugin<SciSpacePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SciSpaceContext = CorsairPluginContext<
	typeof SciSpaceSchema,
	SciSpacePluginOptions,
	undefined,
	typeof scispaceAuthConfig
>;
export type SciSpaceBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SciSpacePlugin<T extends SciSpacePluginOptions> = CorsairPlugin<
	'scispace',
	typeof SciSpaceSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof scispaceAuthConfig
>;

export { endpointSchemas as scispaceEndpointSchemas };
export {
	scispaceEndpointInputSchemas,
	scispaceEndpointOutputSchemas,
} from './endpoints/types';

async function storedKey(
	ctx: KeyBuilderContext<SciSpacePluginOptions, typeof scispaceAuthConfig>,
) {
	try {
		return await ctx.keys?.get_api_key?.();
	} catch (error) {
		// Nothing has been stored for this tenant yet.
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function scispace<const T extends SciSpacePluginOptions>(
	incoming: SciSpacePluginOptions & T = {} as SciSpacePluginOptions & T,
): SciSpacePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	return {
		id: 'scispace',
		authConfig: scispaceAuthConfig,
		schema: SciSpaceSchema,
		options,
		hooks: options.hooks,
		endpoints,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (
			ctx: KeyBuilderContext<SciSpacePluginOptions, typeof scispaceAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			// The key in the options is for a setup with one tenant; a stored one always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const key =
				(await storedKey(ctx)) || (fallback ? options.key : undefined);
			// A key with a line break or another odd character would break the header.
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('scispace', 'api_key');
			return key;
		},
	};
}
