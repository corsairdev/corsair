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
import { ApiframeSchema } from './schema';
import {
	matchApiframe,
	matchApiframeTenant,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	api_key: { account: ['webhook_routing_id'] as const },
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends ApiframeOptions> = CorsairPlugin<
	'apiframe',
	typeof ApiframeSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;

type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};
export type ApiframeOptions = {
	authType?: PickAuth<'api_key'>;
	/** Apiframe API key for the default tenant. */
	key?: string;
	routingId?: string;
	webhookHooks?: AfterHooks<
		NonNullable<Plugin<ApiframeOptions>['webhookHooks']>
	>;
	hooks?: Plugin<ApiframeOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type ApiframeContext = CorsairPluginContext<
	typeof ApiframeSchema,
	ApiframeOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<ApiframeOptions, typeof authConfig>;

export {
	ApiframeSchema,
	endpointSchemas as apiframeEndpointSchemas,
	webhookSchemas as apiframeWebhookSchemas,
};
export type {
	ApiframeEndpointInputs,
	ApiframeEndpointOutputs,
	ApiframeOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function apiframe<const T extends ApiframeOptions>(
	incoming: ApiframeOptions & T = {} as ApiframeOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'apiframe',
		options,
		schema: ApiframeSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		webhookHooks: Object.fromEntries(
			Object.entries(options.webhookHooks ?? {}).map(([group, hooks]) => [
				group,
				Object.fromEntries(
					Object.entries(hooks ?? {}).map(([action, hook]) => [
						action,
						{ after: (hook as { after?: unknown } | undefined)?.after },
					]),
				),
			]),
		) as Plugin<T>['webhookHooks'],
		pluginWebhookMatcher: matchApiframe,
		pluginTenantWebhookMatcher: matchApiframeTenant,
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
			const stored = await readStored(() => ctx.keys?.get_api_key());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key && source !== 'webhook')
				throw new AuthMissingError('apiframe', 'api_key');
			if (source !== 'webhook') return key ?? '';
			const routingId =
				(await readStored(() => ctx.keys?.get_webhook_routing_id())) ??
				((ctx.tenantId ?? 'default') === 'default'
					? options.routingId
					: undefined);
			return JSON.stringify({ key, routingId });
		},
	};
}
