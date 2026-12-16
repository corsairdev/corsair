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
import { LinkedpulseSchema } from './schema';

const authConfig = { api_key: {} } as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends LinkedpulseOptions> = CorsairPlugin<
	'linkedpulse',
	typeof LinkedpulseSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type LinkedpulseOptions = {
	authType?: PickAuth<'api_key'>;
	/** LinkedPulse API key for the default tenant. */
	key?: string;
	hooks?: Plugin<LinkedpulseOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type LinkedpulseContext = CorsairPluginContext<
	typeof LinkedpulseSchema,
	LinkedpulseOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<LinkedpulseOptions, typeof authConfig>;

export { LinkedpulseSchema, endpointSchemas as linkedpulseEndpointSchemas };
export type {
	LinkedpulseEndpointInputs,
	LinkedpulseEndpointOutputs,
	LinkedpulseOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function linkedpulse<const T extends LinkedpulseOptions>(
	incoming: LinkedpulseOptions & T = {} as LinkedpulseOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'linkedpulse',
		options,
		schema: LinkedpulseSchema,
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
			if (!key) throw new AuthMissingError('linkedpulse', 'api_key');
			return key;
		},
	};
}
