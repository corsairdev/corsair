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
import { ShortenrestSchema } from './schema';

const authConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends ShortenrestOptions> = CorsairPlugin<
	'shortenrest',
	typeof ShortenrestSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type ShortenrestOptions = {
	authType?: PickAuth<'api_key'>;
	/** Shorten.REST API key for the default tenant. */
	key?: string;
	hooks?: Plugin<ShortenrestOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type ShortenrestContext = CorsairPluginContext<
	typeof ShortenrestSchema,
	ShortenrestOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<ShortenrestOptions, typeof authConfig>;

export { ShortenrestSchema, endpointSchemas as shortenrestEndpointSchemas };
export type {
	ShortenrestEndpointInputs,
	ShortenrestEndpointOutputs,
	ShortenrestOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function shortenrest<const T extends ShortenrestOptions>(
	incoming: ShortenrestOptions & T = {} as ShortenrestOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'shortenrest',
		options,
		schema: ShortenrestSchema,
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
			if (!key) throw new AuthMissingError('shortenrest', 'api_key');
			return key;
		},
	};
}
