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
import { UnifiSchema } from './schema';
export const unifiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type UnifiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Unifi API key. A stored account key takes precedence. */
	key?: string;
	hooks?: UnifiPlugin<UnifiPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type UnifiContext = CorsairPluginContext<
	typeof UnifiSchema,
	UnifiPluginOptions,
	undefined,
	typeof unifiAuthConfig
>;
export type UnifiBoundEndpoints = BindEndpoints<typeof endpoints>;
export type UnifiPlugin<T extends UnifiPluginOptions> = CorsairPlugin<
	'unifi',
	typeof UnifiSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof unifiAuthConfig
>;

export { endpointSchemas as unifiEndpointSchemas };
export {
	unifiEndpointInputSchemas,
	unifiEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function unifi<const T extends UnifiPluginOptions>(
	incoming: UnifiPluginOptions & T = {} as UnifiPluginOptions & T,
): UnifiPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'unifi',
		authConfig: unifiAuthConfig,
		schema: UnifiSchema,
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
			ctx: KeyBuilderContext<UnifiPluginOptions, typeof unifiAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('unifi', 'api_key');
			return key;
		},
	};
}
