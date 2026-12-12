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
import { VeedSchema } from './schema';

const authConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends VeedOptions> = CorsairPlugin<
	'veed',
	typeof VeedSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type VeedOptions = {
	authType?: PickAuth<'api_key'>;
	/** VEED workspace API key for the default tenant. */
	key?: string;
	hooks?: Plugin<VeedOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type VeedContext = CorsairPluginContext<
	typeof VeedSchema,
	VeedOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<VeedOptions, typeof authConfig>;

export { VeedSchema, endpointSchemas as veedEndpointSchemas };
export type {
	VeedEndpointInputs,
	VeedEndpointOutputs,
	VeedOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function veed<const T extends VeedOptions>(
	incoming: VeedOptions & T = {} as VeedOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'veed',
		options,
		schema: VeedSchema,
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
			if (!key) throw new AuthMissingError('veed', 'api_key');
			return key;
		},
	};
}
