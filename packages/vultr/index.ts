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
import { VultrSchema } from './schema';
export const vultrAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type VultrPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Vultr API key. A stored account key takes precedence. */
	key?: string;
	hooks?: VultrPlugin<VultrPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type VultrContext = CorsairPluginContext<
	typeof VultrSchema,
	VultrPluginOptions,
	undefined,
	typeof vultrAuthConfig
>;
export type VultrBoundEndpoints = BindEndpoints<typeof endpoints>;
export type VultrPlugin<T extends VultrPluginOptions> = CorsairPlugin<
	'vultr',
	typeof VultrSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof vultrAuthConfig
>;

export { endpointSchemas as vultrEndpointSchemas };
export {
	vultrEndpointInputSchemas,
	vultrEndpointOutputSchemas,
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

export function vultr<const T extends VultrPluginOptions>(
	incoming: VultrPluginOptions & T = {} as VultrPluginOptions & T,
): VultrPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'vultr',
		authConfig: vultrAuthConfig,
		schema: VultrSchema,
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
			ctx: KeyBuilderContext<VultrPluginOptions, typeof vultrAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('vultr', 'api_key');
			return key;
		},
	};
}
