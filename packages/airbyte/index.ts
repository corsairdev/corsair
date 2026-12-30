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
import { AirbyteSchema } from './schema';

export const airbyteAuthConfig = {
	api_key: { account: ['client_id', 'base_url'] },
} as const satisfies PluginAuthConfig;

export type AirbytePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	clientId?: string;
	baseUrl?: string;
	hooks?: AirbytePlugin<AirbytePluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AirbyteContext = CorsairPluginContext<
	typeof AirbyteSchema,
	AirbytePluginOptions,
	undefined,
	typeof airbyteAuthConfig
>;
export type AirbyteBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AirbytePlugin<T extends AirbytePluginOptions> = CorsairPlugin<
	'airbyte',
	typeof AirbyteSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof airbyteAuthConfig
>;

export { endpointSchemas as airbyteEndpointSchemas };
export {
	airbyteEndpointInputSchemas,
	airbyteEndpointOutputSchemas,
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

export function airbyte<const T extends AirbytePluginOptions>(
	incoming: AirbytePluginOptions & T = {} as AirbytePluginOptions & T,
): AirbytePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'airbyte',
		authConfig: airbyteAuthConfig,
		schema: AirbyteSchema,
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
			ctx: KeyBuilderContext<AirbytePluginOptions, typeof airbyteAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('airbyte', 'api_key');
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId?.trim() : undefined);
			if (!clientId || /[\r\n]/.test(clientId))
				throw new AuthMissingError('airbyte', 'client_id');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl || /[\r\n]/.test(baseUrl))
				throw new AuthMissingError('airbyte', 'base_url');
			const scope = ctx.tenantId;
			return JSON.stringify({ scope, key, clientId, baseUrl });
		},
	};
}
