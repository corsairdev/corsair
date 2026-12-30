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
import { GoDaddySchema } from './schema';
export const godaddyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type GoDaddyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** GoDaddy API key. A stored account key takes precedence. */
	key?: string;
	hooks?: GoDaddyPlugin<GoDaddyPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GoDaddyContext = CorsairPluginContext<
	typeof GoDaddySchema,
	GoDaddyPluginOptions,
	undefined,
	typeof godaddyAuthConfig
>;
export type GoDaddyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type GoDaddyPlugin<T extends GoDaddyPluginOptions> = CorsairPlugin<
	'godaddy',
	typeof GoDaddySchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof godaddyAuthConfig
>;

export { endpointSchemas as godaddyEndpointSchemas };
export {
	godaddyEndpointInputSchemas,
	godaddyEndpointOutputSchemas,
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

export function godaddy<const T extends GoDaddyPluginOptions>(
	incoming: GoDaddyPluginOptions & T = {} as GoDaddyPluginOptions & T,
): GoDaddyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'godaddy',
		authConfig: godaddyAuthConfig,
		schema: GoDaddySchema,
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
			ctx: KeyBuilderContext<GoDaddyPluginOptions, typeof godaddyAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('godaddy', 'api_key');
			return key;
		},
	};
}
