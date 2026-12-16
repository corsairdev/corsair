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
import { FuseaiSchema } from './schema';

const authConfig = { api_key: {} } as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends FuseaiOptions> = CorsairPlugin<
	'fuseai',
	typeof FuseaiSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type FuseaiOptions = {
	authType?: PickAuth<'api_key'>;
	/** Fuse AI API key for the default tenant. */
	key?: string;
	hooks?: Plugin<FuseaiOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type FuseaiContext = CorsairPluginContext<
	typeof FuseaiSchema,
	FuseaiOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<FuseaiOptions, typeof authConfig>;

export { FuseaiSchema, endpointSchemas as fuseaiEndpointSchemas };
export type {
	FuseaiEndpointInputs,
	FuseaiEndpointOutputs,
	FuseaiOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function fuseai<const T extends FuseaiOptions>(
	incoming: FuseaiOptions & T = {} as FuseaiOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'fuseai',
		options,
		schema: FuseaiSchema,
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
			if (!key) throw new AuthMissingError('fuseai', 'api_key');
			return key;
		},
	};
}
