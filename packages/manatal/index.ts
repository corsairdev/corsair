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
import { ManatalSchema } from './schema';
export const manatalAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ManatalPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Manatal API key. A stored account key takes precedence. */
	key?: string;
	hooks?: ManatalPlugin<ManatalPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ManatalContext = CorsairPluginContext<
	typeof ManatalSchema,
	ManatalPluginOptions,
	undefined,
	typeof manatalAuthConfig
>;
export type ManatalBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ManatalPlugin<T extends ManatalPluginOptions> = CorsairPlugin<
	'manatal',
	typeof ManatalSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof manatalAuthConfig
>;

export { endpointSchemas as manatalEndpointSchemas };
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

export function manatal<const T extends ManatalPluginOptions>(
	incoming: ManatalPluginOptions & T = {} as ManatalPluginOptions & T,
): ManatalPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'manatal',
		authConfig: manatalAuthConfig,
		schema: ManatalSchema,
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
			ctx: KeyBuilderContext<ManatalPluginOptions, typeof manatalAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('manatal', 'api_key');
			return key;
		},
	};
}

export {
	manatalEndpointInputSchemas,
	manatalEndpointOutputSchemas,
} from './endpoints/types';
