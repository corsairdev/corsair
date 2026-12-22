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
import { LeonardoSchema } from './schema';
export const leonardoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LeonardoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Leonardo API key. A stored account key takes precedence. */
	key?: string;
	hooks?: LeonardoPlugin<LeonardoPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type LeonardoContext = CorsairPluginContext<
	typeof LeonardoSchema,
	LeonardoPluginOptions,
	undefined,
	typeof leonardoAuthConfig
>;
export type LeonardoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type LeonardoPlugin<T extends LeonardoPluginOptions> = CorsairPlugin<
	'leonardo',
	typeof LeonardoSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof leonardoAuthConfig
>;

export { endpointSchemas as leonardoEndpointSchemas };
export {
	leonardoEndpointInputSchemas,
	leonardoEndpointOutputSchemas,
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

export function leonardo<const T extends LeonardoPluginOptions>(
	incoming: LeonardoPluginOptions & T = {} as LeonardoPluginOptions & T,
): LeonardoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'leonardo',
		authConfig: leonardoAuthConfig,
		schema: LeonardoSchema,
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
			ctx: KeyBuilderContext<LeonardoPluginOptions, typeof leonardoAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('leonardo', 'api_key');
			return key;
		},
	};
}
