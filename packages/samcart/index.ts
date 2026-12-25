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
import { SamCartSchema } from './schema';

export const samcartAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type SamCartPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: SamCartPlugin<SamCartPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SamCartContext = CorsairPluginContext<
	typeof SamCartSchema,
	SamCartPluginOptions,
	undefined,
	typeof samcartAuthConfig
>;
export type SamCartBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SamCartPlugin<T extends SamCartPluginOptions> = CorsairPlugin<
	'samcart',
	typeof SamCartSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof samcartAuthConfig
>;

export { endpointSchemas as samcartEndpointSchemas };
export {
	samcartEndpointInputSchemas,
	samcartEndpointOutputSchemas,
} from './endpoints/types';

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		// An account that has never saved a key has no encryption key yet.
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function samcart<const T extends SamCartPluginOptions>(
	incoming: SamCartPluginOptions & T = {} as SamCartPluginOptions & T,
): SamCartPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'samcart',
		authConfig: samcartAuthConfig,
		schema: SamCartSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},
		pluginWebhookMatcher: () => false,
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
			ctx: KeyBuilderContext<SamCartPluginOptions, typeof samcartAuthConfig>,
			source,
		) => {
			// Values from the options belong to the default account only.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;

			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('samcart', 'api_key');
			return key;
		},
	};
}
