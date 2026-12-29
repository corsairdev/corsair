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
import { FastlySchema } from './schema';
export const fastlyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FastlyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Fastly API key. A stored account key takes precedence. */
	key?: string;
	hooks?: FastlyPlugin<FastlyPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type FastlyContext = CorsairPluginContext<
	typeof FastlySchema,
	FastlyPluginOptions,
	undefined,
	typeof fastlyAuthConfig
>;
export type FastlyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type FastlyPlugin<T extends FastlyPluginOptions> = CorsairPlugin<
	'fastly',
	typeof FastlySchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof fastlyAuthConfig
>;

export { endpointSchemas as fastlyEndpointSchemas };
export {
	fastlyEndpointInputSchemas,
	fastlyEndpointOutputSchemas,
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

export function fastly<const T extends FastlyPluginOptions>(
	incoming: FastlyPluginOptions & T = {} as FastlyPluginOptions & T,
): FastlyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'fastly',
		authConfig: fastlyAuthConfig,
		schema: FastlySchema,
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
			ctx: KeyBuilderContext<FastlyPluginOptions, typeof fastlyAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('fastly', 'api_key');
			return key;
		},
	};
}
