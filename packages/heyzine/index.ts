import type {
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { HeyzineSchema } from './schema';

const authConfig = {
	api_key: { account: ['client_id'] as const },
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends HeyzineOptions> = CorsairPlugin<
	'heyzine',
	typeof HeyzineSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type HeyzineOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account API key for the default tenant. */
	key?: string;
	/** Heyzine client ID for document conversion. */
	clientId?: string;
	hooks?: Plugin<HeyzineOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type HeyzineContext = CorsairPluginContext<
	typeof HeyzineSchema,
	HeyzineOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<HeyzineOptions, typeof authConfig>;

export { HeyzineSchema, endpointSchemas as heyzineEndpointSchemas };
export type {
	HeyzineEndpointInputs,
	HeyzineEndpointOutputs,
	HeyzineOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function heyzine<const T extends HeyzineOptions>(
	incoming: HeyzineOptions & T = {} as HeyzineOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'heyzine',
		options,
		schema: HeyzineSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(custom, name),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source !== 'endpoint') return '';
			const [storedKey, storedClientId] = await Promise.all([
				readStored(() => ctx.keys?.get_api_key()),
				readStored(() => ctx.keys?.get_client_id()),
			]);
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			return JSON.stringify({
				key: storedKey || (defaultTenant ? options.key : undefined),
				clientId:
					storedClientId || (defaultTenant ? options.clientId : undefined),
			});
		},
	};
}
