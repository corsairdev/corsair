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
import { OddsRelaySchema } from './schema';

export const oddsrelayAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type OddsRelayPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: OddsRelayPlugin<OddsRelayPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OddsRelayContext = CorsairPluginContext<
	typeof OddsRelaySchema,
	OddsRelayPluginOptions,
	undefined,
	typeof oddsrelayAuthConfig
>;
export type OddsRelayBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OddsRelayPlugin<T extends OddsRelayPluginOptions> = CorsairPlugin<
	'oddsrelay',
	typeof OddsRelaySchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof oddsrelayAuthConfig
>;

export { endpointSchemas as oddsrelayEndpointSchemas };
export {
	oddsrelayEndpointInputSchemas,
	oddsrelayEndpointOutputSchemas,
} from './endpoints/types';

async function storedKey(
	ctx: KeyBuilderContext<OddsRelayPluginOptions, typeof oddsrelayAuthConfig>,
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

export function oddsrelay<const T extends OddsRelayPluginOptions>(
	incoming: OddsRelayPluginOptions & T = {} as OddsRelayPluginOptions & T,
): OddsRelayPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	return {
		id: 'oddsrelay',
		authConfig: oddsrelayAuthConfig,
		schema: OddsRelaySchema,
		options,
		hooks: options.hooks,
		endpoints,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (
			ctx: KeyBuilderContext<
				OddsRelayPluginOptions,
				typeof oddsrelayAuthConfig
			>,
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
				throw new AuthMissingError('oddsrelay', 'api_key');
			return key;
		},
	};
}
