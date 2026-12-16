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
import { AdtractionSchema } from './schema';

const authConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends AdtractionOptions> = CorsairPlugin<
	'adtraction',
	typeof AdtractionSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type AdtractionOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account API key for the default tenant. */
	key?: string;
	hooks?: Plugin<AdtractionOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type AdtractionContext = CorsairPluginContext<
	typeof AdtractionSchema,
	AdtractionOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<AdtractionOptions, typeof authConfig>;

export { AdtractionSchema, endpointSchemas as adtractionEndpointSchemas };
export type {
	AdtractionEndpointInputs,
	AdtractionEndpointOutputs,
	AdtractionOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function adtraction<const T extends AdtractionOptions>(
	incoming: AdtractionOptions & T = {} as AdtractionOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'adtraction',
		options,
		schema: AdtractionSchema,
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
			const stored = await readStored(() => ctx.keys?.get_api_key());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('adtraction', 'api_key');
			return key;
		},
	};
}
