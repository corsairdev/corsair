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
import { AlttextlabSchema } from './schema';

const authConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends AlttextlabOptions> = CorsairPlugin<
	'alttextlab',
	typeof AlttextlabSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type AlttextlabOptions = {
	authType?: PickAuth<'api_key'>;
	/** AltTextLab API key for the default tenant. */
	key?: string;
	hooks?: Plugin<AlttextlabOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type AlttextlabContext = CorsairPluginContext<
	typeof AlttextlabSchema,
	AlttextlabOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<AlttextlabOptions, typeof authConfig>;

export { AlttextlabSchema, endpointSchemas as alttextlabEndpointSchemas };
export type {
	AlttextlabEndpointInputs,
	AlttextlabEndpointOutputs,
	AlttextlabOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function alttextlab<const T extends AlttextlabOptions>(
	incoming: AlttextlabOptions & T = {} as AlttextlabOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'alttextlab',
		options,
		schema: AlttextlabSchema,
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
			if (!key) throw new AuthMissingError('alttextlab', 'api_key');
			return key;
		},
	};
}
