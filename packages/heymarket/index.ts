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
import { HeymarketSchema } from './schema';
import {
	matchesHeymarket,
	matchHeymarketTenant,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	api_key: {
		account: ['secret_id', 'webhook_token', 'webhook_routing_id'] as const,
	},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends HeymarketOptions> = CorsairPlugin<
	'heymarket',
	typeof HeymarketSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;

export type HeymarketOptions = {
	authType?: PickAuth<'api_key'>;
	/** Heymarket API key for the default tenant. */
	key?: string;
	secretId?: string;
	webhookToken?: string;
	routingId?: string;
	webhookHooks?: Plugin<HeymarketOptions>['webhookHooks'];
	hooks?: Plugin<HeymarketOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type HeymarketContext = CorsairPluginContext<
	typeof HeymarketSchema,
	HeymarketOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<HeymarketOptions, typeof authConfig>;

export {
	HeymarketSchema,
	endpointSchemas as heymarketEndpointSchemas,
	webhookSchemas as heymarketWebhookSchemas,
};
export type {
	HeymarketEndpointInputs,
	HeymarketEndpointOutputs,
	HeymarketOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function heymarket<const T extends HeymarketOptions>(
	incoming: HeymarketOptions & T = {} as HeymarketOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'heymarket',
		options,
		schema: HeymarketSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		webhookHooks: options.webhookHooks,
		pluginWebhookMatcher: matchesHeymarket,
		pluginTenantWebhookMatcher: matchHeymarketTenant,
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
			const secretId =
				(await readStored(() => ctx.keys?.get_secret_id())) ||
				(defaultTenant ? options.secretId : undefined);
			if (!key) throw new AuthMissingError('heymarket', 'api_key');
			return JSON.stringify({ key, secretId });
		},
	};
}
