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
import { DromoSchema } from './schema';
export const dromoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DromoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Dromo API key. A stored account key takes precedence. */
	key?: string;
	hooks?: DromoPlugin<DromoPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DromoContext = CorsairPluginContext<
	typeof DromoSchema,
	DromoPluginOptions,
	undefined,
	typeof dromoAuthConfig
>;
export type DromoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type DromoPlugin<T extends DromoPluginOptions> = CorsairPlugin<
	'dromo',
	typeof DromoSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof dromoAuthConfig
>;

export { endpointSchemas as dromoEndpointSchemas };
export {
	dromoEndpointInputSchemas,
	dromoEndpointOutputSchemas,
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

export function dromo<const T extends DromoPluginOptions>(
	incoming: DromoPluginOptions & T = {} as DromoPluginOptions & T,
): DromoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'dromo',
		authConfig: dromoAuthConfig,
		schema: DromoSchema,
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
			ctx: KeyBuilderContext<DromoPluginOptions, typeof dromoAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('dromo', 'api_key');
			return key;
		},
	};
}

export type DromoKeyBuilderContext = KeyBuilderContext<
	DromoPluginOptions,
	typeof dromoAuthConfig
>;
export type BaseDromoPlugin<T extends DromoPluginOptions> = DromoPlugin<T>;
export type InternalDromoPlugin = DromoPlugin<DromoPluginOptions>;
export type ExternalDromoPlugin<T extends DromoPluginOptions> = DromoPlugin<T>;
export { endpointMeta as dromoEndpointMeta };
