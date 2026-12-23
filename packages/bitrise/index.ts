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
import { BitriseSchema } from './schema';
export const bitriseAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BitrisePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Bitrise API key. A stored account key takes precedence. */
	key?: string;
	hooks?: BitrisePlugin<BitrisePluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BitriseContext = CorsairPluginContext<
	typeof BitriseSchema,
	BitrisePluginOptions,
	undefined,
	typeof bitriseAuthConfig
>;
export type BitriseBoundEndpoints = BindEndpoints<typeof endpoints>;
export type BitrisePlugin<T extends BitrisePluginOptions> = CorsairPlugin<
	'bitrise',
	typeof BitriseSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof bitriseAuthConfig
>;

export { endpointSchemas as bitriseEndpointSchemas };
export {
	bitriseEndpointInputSchemas,
	bitriseEndpointOutputSchemas,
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

export function bitrise<const T extends BitrisePluginOptions>(
	incoming: BitrisePluginOptions & T = {} as BitrisePluginOptions & T,
): BitrisePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bitrise',
		authConfig: bitriseAuthConfig,
		schema: BitriseSchema,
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
			ctx: KeyBuilderContext<BitrisePluginOptions, typeof bitriseAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('bitrise', 'api_key');
			return key;
		},
	};
}
