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
import { ManychatSchema } from './schema';
export const manychatAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ManychatPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Manychat API key. A stored account key takes precedence. */
	key?: string;
	hooks?: ManychatPlugin<ManychatPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ManychatContext = CorsairPluginContext<
	typeof ManychatSchema,
	ManychatPluginOptions,
	undefined,
	typeof manychatAuthConfig
>;
export type ManychatBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ManychatPlugin<T extends ManychatPluginOptions> = CorsairPlugin<
	'manychat',
	typeof ManychatSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof manychatAuthConfig
>;

export { endpointSchemas as manychatEndpointSchemas };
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

export function manychat<const T extends ManychatPluginOptions>(
	incoming: ManychatPluginOptions & T = {} as ManychatPluginOptions & T,
): ManychatPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'manychat',
		authConfig: manychatAuthConfig,
		schema: ManychatSchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: () => false,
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
			ctx: KeyBuilderContext<ManychatPluginOptions, typeof manychatAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('manychat', 'api_key');
			return key;
		},
	};
}

export {
	manychatEndpointInputSchemas,
	manychatEndpointOutputSchemas,
} from './endpoints/types';
