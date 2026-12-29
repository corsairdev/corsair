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
import { TypesenseSchema } from './schema';
export const typesenseAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type TypesensePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	baseUrl?: string;

	hooks?: TypesensePlugin<TypesensePluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TypesenseContext = CorsairPluginContext<
	typeof TypesenseSchema,
	TypesensePluginOptions,
	undefined,
	typeof typesenseAuthConfig
>;
export type TypesenseBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TypesensePlugin<T extends TypesensePluginOptions> = CorsairPlugin<
	'typesense',
	typeof TypesenseSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof typesenseAuthConfig
>;

export { endpointSchemas as typesenseEndpointSchemas };
export {
	typesenseEndpointInputSchemas,
	typesenseEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function typesense<const T extends TypesensePluginOptions>(
	incoming: TypesensePluginOptions & T = {} as TypesensePluginOptions & T,
): TypesensePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'typesense',
		authConfig: typesenseAuthConfig,
		schema: TypesenseSchema,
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
			ctx: KeyBuilderContext<
				TypesensePluginOptions,
				typeof typesenseAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('typesense', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl : undefined);
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('typesense', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
