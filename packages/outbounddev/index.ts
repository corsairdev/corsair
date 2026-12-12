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
import { OutbounddevSchema } from './schema';

const authConfig = { api_key: {} } as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends OutbounddevOptions> = CorsairPlugin<
	'outbounddev',
	typeof OutbounddevSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof authConfig
>;

export type OutbounddevOptions = {
	authType?: PickAuth<'api_key'>;
	/** outbound.dev API key for the unscoped default connection. */
	key?: string;
	hooks?: Plugin<OutbounddevOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type OutbounddevContext = CorsairPluginContext<
	typeof OutbounddevSchema,
	OutbounddevOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<OutbounddevOptions, typeof authConfig> &
	Partial<Pick<OutbounddevContext, 'database'>>;

function allowsOptionKey(ctx: KeyContext) {
	if ((ctx.tenantId ?? 'default') !== 'default') return false;
	if ('hasExplicitAccount' in ctx) return ctx.hasExplicitAccount === false;
	// Older SDKs cannot tell an unscoped call from a selection by row ID,
	// even when there is only one unnamed account. Allow standalone use only.
	return !ctx.database && !ctx.keys;
}

export { OutbounddevSchema, endpointSchemas as outbounddevEndpointSchemas };
export type {
	OutbounddevEndpointInputs,
	OutbounddevEndpointOutputs,
	OutbounddevOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function outbounddev<const T extends OutbounddevOptions>(
	incoming: OutbounddevOptions & T = {} as OutbounddevOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'outbounddev',
		options,
		schema: OutbounddevSchema,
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
			const key =
				(await readStored(() => ctx.keys?.get_api_key())) ||
				(allowsOptionKey(ctx) ? options.key : undefined);
			if (!key) throw new AuthMissingError('outbounddev', 'api_key');
			return key;
		},
	};
}
