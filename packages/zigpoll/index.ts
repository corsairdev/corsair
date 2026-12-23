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
import { ZigpollSchema } from './schema';
import {
	matchZigpoll,
	matchZigpollTenant,
	webhookSchemas,
	webhooks,
} from './webhooks';

const authConfig = {
	api_key: {
		account: ['webhook_account_id', 'webhook_signing_secret'] as const,
	},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends ZigpollOptions> = CorsairPlugin<
	'zigpoll',
	typeof ZigpollSchema,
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
export type ZigpollOptions = {
	authType?: PickAuth<'api_key'>;
	/** Zigpoll API key for the default tenant. */
	key?: string;
	accountId?: string;
	signingSecret?: string;
	webhookHooks?: AfterHooks<
		NonNullable<Plugin<ZigpollOptions>['webhookHooks']>
	>;
	hooks?: Plugin<ZigpollOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type ZigpollContext = CorsairPluginContext<
	typeof ZigpollSchema,
	ZigpollOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<ZigpollOptions, typeof authConfig>;

export {
	ZigpollSchema,
	endpointSchemas as zigpollEndpointSchemas,
	webhookSchemas as zigpollWebhookSchemas,
};
export type {
	ZigpollEndpointInputs,
	ZigpollEndpointOutputs,
	ZigpollOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function zigpoll<const T extends ZigpollOptions>(
	incoming: ZigpollOptions & T = {} as ZigpollOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'zigpoll',
		options,
		schema: ZigpollSchema,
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
		pluginWebhookMatcher: matchZigpoll,
		pluginTenantWebhookMatcher: matchZigpollTenant,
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
				throw new AuthMissingError('zigpoll', 'api_key');
			if (source !== 'webhook') return key ?? '';
			const accountId =
				(await readStored(() => ctx.keys?.get_webhook_account_id())) ??
				((ctx.tenantId ?? 'default') === 'default'
					? options.accountId
					: undefined);
			const signingSecret =
				(await readStored(() => ctx.keys?.get_webhook_signing_secret())) ??
				((ctx.tenantId ?? 'default') === 'default'
					? options.signingSecret
					: undefined);
			return JSON.stringify({ signingSecret, accountId });
		},
	};
}
