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
import { z } from 'zod';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { CardlySchema } from './schema';
import {
	matchCardly,
	matchCardlyTenant,
	parseJson,
	webhookSchemas,
	webhooks,
} from './webhooks/events';

const authConfig = {
	api_key: { account: ['routing_id', 'webhook_secrets'] as const },
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends CardlyOptions> = CorsairPlugin<
	'cardly',
	typeof CardlySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;
type WebhookHooks = NonNullable<Plugin<CardlyOptions>['webhookHooks']>;
type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};
export type CardlyOptions = {
	authType?: PickAuth<'api_key'>;
	/** Business account API key for the default tenant. */
	key?: string;
	hooks?: Plugin<CardlyOptions>['hooks'];
	webhookHooks?: AfterHooks<WebhookHooks>;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type CardlyContext = CorsairPluginContext<
	typeof CardlySchema,
	CardlyOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<CardlyOptions, typeof authConfig>;

export {
	CardlySchema,
	endpointSchemas as cardlyEndpointSchemas,
	webhookSchemas as cardlyWebhookSchemas,
};
export type {
	CardlyEndpointInputs,
	CardlyEndpointOutputs,
	CardlyOperationId,
} from './endpoints/types';

const secretMap = z
	.record(z.guid(), z.string().min(1))
	.refine((map) => Object.keys(map).length <= 10);

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function cardly<const T extends CardlyOptions>(
	options: CardlyOptions & T = {} as CardlyOptions & T,
): Plugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	const webhookHooks = Object.fromEntries(
		Object.entries(options.webhookHooks ?? {}).map(([group, hooks]) => [
			group,
			Object.fromEntries(
				Object.entries(hooks ?? {}).map(([action, hook]) => [
					action,
					{ after: (hook as { after?: unknown } | undefined)?.after },
				]),
			),
		]),
	) as WebhookHooks;
	return {
		id: 'cardly',
		options: { ...options, authType: 'api_key' },
		schema: CardlySchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		webhookHooks,
		pluginWebhookMatcher: (request) =>
			matchCardly(request) &&
			Object.values(webhooks).some((group) =>
				Object.values(group).some((event) => event.match(request)),
			),
		pluginTenantWebhookMatcher: matchCardlyTenant,
		errorHandlers: Object.fromEntries(
			Object.entries({
				...custom,
				...Object.fromEntries(
					Object.entries(specific).filter(
						([name]) => !Object.hasOwn(custom, name),
					),
				),
				DEFAULT: customDefault ?? DEFAULT,
			} as CorsairErrorHandler).flatMap(([name, entry]) =>
				entry
					? [
							[
								name,
								{
									match: entry.match,
									handler: (async (error, context) => {
										const retry = await entry.handler(error, context);
										const operation =
											context.operation as keyof typeof endpointMeta;
										return endpointMeta[operation]?.riskLevel === 'read'
											? retry
											: { ...retry, maxRetries: 0 };
									}) as typeof entry.handler,
								},
							],
						]
					: [],
			),
		) as CorsairErrorHandler,
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source === 'webhook') {
				const [routingId, stored] = await Promise.all([
					readStored(() => ctx.keys?.get_routing_id()),
					readStored(() => ctx.keys?.get_webhook_secrets()),
				]);
				const secrets = secretMap.safeParse(parseJson(stored));
				if (stored && !secrets.success)
					throw new Error(
						'Set webhook_secrets to a JSON map of up to ten Cardly subscription IDs.',
					);
				return JSON.stringify({
					routingId,
					secrets: secrets.success ? Object.values(secrets.data) : [],
				});
			}
			const stored = await readStored(() => ctx.keys?.get_api_key());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('cardly', 'api_key');
			return key;
		},
	};
}
