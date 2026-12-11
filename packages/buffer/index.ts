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
import { BufferSchema } from './schema';

const authConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends BufferOptions> = CorsairPlugin<
	'buffer',
	typeof BufferSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;
export type BufferOptions = {
	authType?: PickAuth<'api_key'>;
	/** Buffer API key for the default tenant. */
	key?: string;
	hooks?: Plugin<BufferOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type BufferContext = CorsairPluginContext<
	typeof BufferSchema,
	BufferOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<BufferOptions, typeof authConfig>;
export { BufferSchema, endpointSchemas as bufferEndpointSchemas };
export type {
	BufferEndpointInputs,
	BufferEndpointOutputs,
	BufferOperationId,
} from './endpoints/types';

async function getKey(resolver: () => Promise<string | null | undefined>) {
	try {
		return await resolver();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}
export function buffer<const T extends BufferOptions>(
	incoming: BufferOptions & T = {} as BufferOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'buffer',
		schema: BufferSchema,
		options,
		hooks: options.hooks,
		authConfig,
		endpoints,
		endpointMeta,
		endpointSchemas,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([field]) => !Object.hasOwn(custom, field),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source !== 'endpoint') return '';
			const key =
				(await getKey(() => ctx.keys?.get_api_key())) ??
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('buffer', 'api_key');
			return key;
		},
	};
}
