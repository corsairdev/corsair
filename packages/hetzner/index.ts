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
import { HetznerSchema } from './schema';
export const hetznerAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HetznerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Hetzner API key. A stored account key takes precedence. */
	key?: string;
	hooks?: HetznerPlugin<HetznerPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HetznerContext = CorsairPluginContext<
	typeof HetznerSchema,
	HetznerPluginOptions,
	undefined,
	typeof hetznerAuthConfig
>;
export type HetznerBoundEndpoints = BindEndpoints<typeof endpoints>;
export type HetznerPlugin<T extends HetznerPluginOptions> = CorsairPlugin<
	'hetzner',
	typeof HetznerSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof hetznerAuthConfig
>;

export { endpointSchemas as hetznerEndpointSchemas };
export {
	hetznerEndpointInputSchemas,
	hetznerEndpointOutputSchemas,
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

export function hetzner<const T extends HetznerPluginOptions>(
	incoming: HetznerPluginOptions & T = {} as HetznerPluginOptions & T,
): HetznerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hetzner',
		authConfig: hetznerAuthConfig,
		schema: HetznerSchema,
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
			ctx: KeyBuilderContext<HetznerPluginOptions, typeof hetznerAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('hetzner', 'api_key');
			return key;
		},
	};
}
