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
import { DemodeskSchema } from './schema';
import { webhookSchemas, webhooks } from './webhooks/events';
import { matchDemodeskTenant, matchesDemodesk } from './webhooks/verify';

const authConfig = {
	api_key: {
		account: ['webhook_token', 'webhook_routing_id'] as const,
	},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends DemodeskOptions> = CorsairPlugin<
	'demodesk',
	typeof DemodeskSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;

export type DemodeskOptions = {
	authType?: PickAuth<'api_key'>;
	/** Demodesk API key for the default tenant. */
	key?: string;
	webhookToken?: string;
	routingId?: string;
	webhookHooks?: Plugin<DemodeskOptions>['webhookHooks'];
	hooks?: Plugin<DemodeskOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type DemodeskContext = CorsairPluginContext<
	typeof DemodeskSchema,
	DemodeskOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<DemodeskOptions, typeof authConfig>;

export {
	DemodeskSchema,
	endpointSchemas as demodeskEndpointSchemas,
	webhookSchemas as demodeskWebhookSchemas,
};
export type {
	DemodeskEndpointInputs,
	DemodeskEndpointOutputs,
	DemodeskOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function demodesk<const T extends DemodeskOptions>(
	incoming: DemodeskOptions & T = {} as DemodeskOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'demodesk',
		options,
		schema: DemodeskSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		pluginWebhookMatcher: matchesDemodesk,
		pluginTenantWebhookMatcher: matchDemodeskTenant,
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
			if (source === 'webhook') {
				const token =
					(await readStored(() => ctx.keys?.get_webhook_token())) ||
					(defaultTenant ? options.webhookToken : undefined);
				const routingId =
					(await readStored(() => ctx.keys?.get_webhook_routing_id())) ||
					(defaultTenant ? options.routingId : undefined);
				return JSON.stringify({ token, routingId });
			}
			const key =
				(await readStored(() => ctx.keys?.get_api_key())) ||
				(defaultTenant ? options.key : undefined);
			if (!key) throw new AuthMissingError('demodesk', 'api_key');
			return key;
		},
	};
}
