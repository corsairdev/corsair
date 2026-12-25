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
import { GlideSchema } from './schema';
export const glideAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type GlidePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: GlidePlugin<GlidePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GlideContext = CorsairPluginContext<
	typeof GlideSchema,
	GlidePluginOptions,
	undefined,
	typeof glideAuthConfig
>;
export type GlideBoundEndpoints = BindEndpoints<typeof endpoints>;

export type GlidePlugin<T extends GlidePluginOptions> = CorsairPlugin<
	'glide',
	typeof GlideSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof glideAuthConfig
>;

export { endpointSchemas as glideEndpointSchemas };

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function glide<const T extends GlidePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: GlidePluginOptions & T = {} as GlidePluginOptions & T,
): GlidePlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'glide',
		authConfig: glideAuthConfig,
		schema: GlideSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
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
			ctx: KeyBuilderContext<GlidePluginOptions, typeof glideAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup. A stored value always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('glide', 'api_key');
			return key;
		},
	};
}
