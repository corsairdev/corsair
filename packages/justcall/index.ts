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
import { JustcallSchema } from './schema';

const authConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends JustcallOptions> = CorsairPlugin<
	'justcall',
	typeof JustcallSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type JustcallOptions = {
	authType?: PickAuth<'api_key'>;
	/** JustCall API key for the default tenant. */
	key?: string;
	/** API secret paired with this tenant’s API key. */
	secret?: string;
	hooks?: Plugin<JustcallOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type JustcallContext = CorsairPluginContext<
	typeof JustcallSchema,
	JustcallOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<JustcallOptions, typeof authConfig>;

export { JustcallSchema, endpointSchemas as justcallEndpointSchemas };
export type {
	JustcallEndpointInputs,
	JustcallEndpointOutputs,
	JustcallOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function justcall<const T extends JustcallOptions>(
	incoming: JustcallOptions & T = {} as JustcallOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'justcall',
		options,
		schema: JustcallSchema,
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
		keyBuilder: async (ctx: KeyContext) => {
			const [storedKey, storedSecret] = await Promise.all([
				readStored(() => ctx.keys?.get_api_key()),
				readStored(() => ctx.keys?.get_api_secret()),
			]);
			const useDefault =
				(ctx.tenantId ?? 'default') === 'default' &&
				!storedKey &&
				!storedSecret;
			const key = storedKey || (useDefault ? options.key : undefined);
			const secret = storedSecret || (useDefault ? options.secret : undefined);
			if (!key || !secret) throw new AuthMissingError('justcall', 'api_key');
			return JSON.stringify({ key, secret });
		},
	};
}
