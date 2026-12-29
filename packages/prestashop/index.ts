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
import { PrestaShopSchema } from './schema';
export const prestashopAuthConfig = {
	api_key: { account: ['base_url'] },
} as const satisfies PluginAuthConfig;

export type PrestaShopPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	baseUrl?: string;
	hooks?: PrestaShopPlugin<PrestaShopPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PrestaShopContext = CorsairPluginContext<
	typeof PrestaShopSchema,
	PrestaShopPluginOptions,
	undefined,
	typeof prestashopAuthConfig
>;
export type PrestaShopBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PrestaShopPlugin<T extends PrestaShopPluginOptions> = CorsairPlugin<
	'prestashop',
	typeof PrestaShopSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof prestashopAuthConfig
>;

export { endpointSchemas as prestashopEndpointSchemas };
export {
	prestashopEndpointInputSchemas,
	prestashopEndpointOutputSchemas,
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

export function prestashop<const T extends PrestaShopPluginOptions>(
	incoming: PrestaShopPluginOptions & T = {} as PrestaShopPluginOptions & T,
): PrestaShopPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'prestashop',
		authConfig: prestashopAuthConfig,
		schema: PrestaShopSchema,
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
			ctx: KeyBuilderContext<
				PrestaShopPluginOptions,
				typeof prestashopAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('prestashop', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl) throw new AuthMissingError('prestashop', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
