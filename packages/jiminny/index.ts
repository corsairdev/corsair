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
import { JiminnySchema } from './schema';

const authConfig = {
	api_key: {
		account: ['region'] as const,
	},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends JiminnyOptions> = CorsairPlugin<
	'jiminny',
	typeof JiminnySchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type JiminnyOptions = {
	authType?: PickAuth<'api_key'>;
	/** Jiminny API key for the default tenant. */
	key?: string;
	region?: 'us' | 'eu';
	hooks?: Plugin<JiminnyOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type JiminnyContext = CorsairPluginContext<
	typeof JiminnySchema,
	JiminnyOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<JiminnyOptions, typeof authConfig>;

export { JiminnySchema, endpointSchemas as jiminnyEndpointSchemas };
export type {
	JiminnyEndpointInputs,
	JiminnyEndpointOutputs,
	JiminnyOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function jiminny<const T extends JiminnyOptions>(
	incoming: JiminnyOptions & T = {} as JiminnyOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'jiminny',
		options,
		schema: JiminnySchema,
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
			const region =
				(await readStored(() => ctx.keys?.get_region())) ||
				(defaultTenant ? options.region : undefined) ||
				'us';
			if (!key) throw new AuthMissingError('jiminny', 'api_key');
			if (region !== 'us' && region !== 'eu')
				throw new Error('Choose the US or EU Jiminny region.');
			return JSON.stringify({ key, region });
		},
	};
}
