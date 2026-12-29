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
import { ScalewaySchema } from './schema';
export const scalewayAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ScalewayPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Scaleway API key. A stored account key takes precedence. */
	key?: string;
	hooks?: ScalewayPlugin<ScalewayPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ScalewayContext = CorsairPluginContext<
	typeof ScalewaySchema,
	ScalewayPluginOptions,
	undefined,
	typeof scalewayAuthConfig
>;
export type ScalewayBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ScalewayPlugin<T extends ScalewayPluginOptions> = CorsairPlugin<
	'scaleway',
	typeof ScalewaySchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof scalewayAuthConfig
>;

export { endpointSchemas as scalewayEndpointSchemas };
export {
	scalewayEndpointInputSchemas,
	scalewayEndpointOutputSchemas,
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

export function scaleway<const T extends ScalewayPluginOptions>(
	incoming: ScalewayPluginOptions & T = {} as ScalewayPluginOptions & T,
): ScalewayPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'scaleway',
		authConfig: scalewayAuthConfig,
		schema: ScalewaySchema,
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
			ctx: KeyBuilderContext<ScalewayPluginOptions, typeof scalewayAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('scaleway', 'api_key');
			return key;
		},
	};
}
