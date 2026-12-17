import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { connection, storedValue } from './client';
import {
	kajabiEndpointMeta,
	kajabiEndpointSchemas,
	kajabiEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { KajabiSchema } from './schema';

export const kajabiAuthConfig = {
	api_key: { account: ['client_id'] as const },
} as const satisfies PluginAuthConfig;

export type KajabiPluginOptions = {
	authType?: 'api_key';
	key?: string;
	clientId?: string;
	hooks?: KajabiPlugin<KajabiPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kajabiEndpoints>;
};

export type KajabiContext = CorsairPluginContext<
	typeof KajabiSchema,
	KajabiPluginOptions,
	undefined,
	typeof kajabiAuthConfig
>;
export type KajabiBoundEndpoints = BindEndpoints<typeof kajabiEndpoints>;

export type KajabiPlugin<T extends KajabiPluginOptions> = CorsairPlugin<
	'kajabi',
	typeof KajabiSchema,
	typeof kajabiEndpoints,
	{},
	T,
	'api_key',
	typeof kajabiAuthConfig
>;

export { kajabiEndpointSchemas };

export function kajabi<const T extends KajabiPluginOptions>(
	incoming: KajabiPluginOptions & T = {} as KajabiPluginOptions & T,
): KajabiPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'kajabi',
		authConfig: kajabiAuthConfig,
		schema: KajabiSchema,
		options,
		hooks: options.hooks,
		endpoints: kajabiEndpoints,
		webhooks: {},
		endpointMeta: kajabiEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof kajabiEndpoints
		>,
		endpointSchemas: kajabiEndpointSchemas,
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
			ctx: KeyBuilderContext<KajabiPluginOptions, typeof kajabiAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [key, clientId] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_client_id?.()),
			]);
			const useDefaults =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const parsed = connection.safeParse({
				key: key ?? (useDefaults ? options.key : undefined),
				clientId: clientId ?? (useDefaults ? options.clientId : undefined),
			});
			if (!parsed.success) throw new AuthMissingError('kajabi', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	kajabiEndpointInputSchemas,
	kajabiEndpointOutputSchemas,
} from './endpoints/types';
