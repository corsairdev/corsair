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
import { AuthMissingError } from 'corsair/core';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { KittaiSchema } from './schema';

const authConfig = { api_key: {} } as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends KittaiOptions> = CorsairPlugin<
	'kittai',
	typeof KittaiSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type KittaiOptions = {
	authType?: PickAuth<'api_key'>;
	/** Kitt AI API key for the default tenant. */
	key?: string;
	hooks?: Plugin<KittaiOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type KittaiContext = CorsairPluginContext<
	typeof KittaiSchema,
	KittaiOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<KittaiOptions, typeof authConfig>;

export { KittaiSchema, endpointSchemas as kittaiEndpointSchemas };
export type {
	KittaiEndpointInputs,
	KittaiEndpointOutputs,
	KittaiOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function kittai<const T extends KittaiOptions>(
	incoming: KittaiOptions & T = {} as KittaiOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'kittai',
		options,
		schema: KittaiSchema,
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
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source !== 'endpoint') return '';
			const key =
				(await readStored(() => ctx.keys?.get_api_key())) ||
				(defaultTenant ? options.key : undefined);
			if (!key) throw new AuthMissingError('kittai', 'api_key');
			return key;
		},
	};
}
