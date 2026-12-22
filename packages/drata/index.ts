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
import { DrataSchema } from './schema';
export const drataAuthConfig = {
	api_key: { account: ['region', 'client_id', 'scope'] },
} as const satisfies PluginAuthConfig;

export type DrataPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Drata API key. A stored account key takes precedence. */
	key?: string;
	region?: string;
	clientId?: string;
	scope?: string;
	hooks?: DrataPlugin<DrataPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DrataContext = CorsairPluginContext<
	typeof DrataSchema,
	DrataPluginOptions,
	undefined,
	typeof drataAuthConfig
>;
export type DrataBoundEndpoints = BindEndpoints<typeof endpoints>;
export type DrataPlugin<T extends DrataPluginOptions> = CorsairPlugin<
	'drata',
	typeof DrataSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof drataAuthConfig
>;

export { endpointSchemas as drataEndpointSchemas };
export {
	drataEndpointInputSchemas,
	drataEndpointOutputSchemas,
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

export function drata<const T extends DrataPluginOptions>(
	incoming: DrataPluginOptions & T = {} as DrataPluginOptions & T,
): DrataPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'drata',
		authConfig: drataAuthConfig,
		schema: DrataSchema,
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
			ctx: KeyBuilderContext<DrataPluginOptions, typeof drataAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('drata', 'api_key');
			const region =
				(await storedValue(() => ctx.keys?.get_region?.())) ??
				(fallback ? options.region?.trim() : undefined);
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId?.trim() : undefined);
			const scope =
				(await storedValue(() => ctx.keys?.get_scope?.())) ??
				(fallback ? options.scope?.trim() : undefined);
			return JSON.stringify({ key, region, clientId, scope });
		},
	};
}
