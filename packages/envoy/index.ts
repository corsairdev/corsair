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
import { EnvoySchema } from './schema';
import {
	matchEnvoyTenant,
	matchesEnvoy,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	api_key: {
		account: ['webhook_secret', 'webhook_routing_id'] as const,
	},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends EnvoyOptions> = CorsairPlugin<
	'envoy',
	typeof EnvoySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;

export type EnvoyOptions = {
	authType?: PickAuth<'api_key'>;
	/** Envoy API key for the default tenant. */
	key?: string;
	webhookSecret?: string;
	routingId?: string;
	webhookHooks?: Plugin<EnvoyOptions>['webhookHooks'];
	hooks?: Plugin<EnvoyOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type EnvoyContext = CorsairPluginContext<
	typeof EnvoySchema,
	EnvoyOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<EnvoyOptions, typeof authConfig>;

export {
	EnvoySchema,
	endpointSchemas as envoyEndpointSchemas,
	webhookSchemas as envoyWebhookSchemas,
};
export type {
	EnvoyEndpointInputs,
	EnvoyEndpointOutputs,
	EnvoyOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function envoy<const T extends EnvoyOptions>(
	incoming: EnvoyOptions & T = {} as EnvoyOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'envoy',
		options,
		schema: EnvoySchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		pluginWebhookMatcher: matchesEnvoy,
		pluginTenantWebhookMatcher: matchEnvoyTenant,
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
				const secret =
					(await readStored(() => ctx.keys?.get_webhook_secret())) ||
					(defaultTenant ? options.webhookSecret : undefined);
				const routingId =
					(await readStored(() => ctx.keys?.get_webhook_routing_id())) ||
					(defaultTenant ? options.routingId : undefined);
				return JSON.stringify({ secret, routingId });
			}
			const key =
				(await readStored(() => ctx.keys?.get_api_key())) ||
				(defaultTenant ? options.key : undefined);
			if (!key) throw new AuthMissingError('envoy', 'api_key');
			return key;
		},
	};
}
