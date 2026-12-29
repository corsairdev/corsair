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
import { OrdinalSchema } from './schema';
import { webhookSchemas, webhooks } from './webhooks/events';
import { matchOrdinal, matchOrdinalTenant, parseJson } from './webhooks/verify';

const authConfig = {
	api_key: { account: ['workspace_id', 'webhook_secrets'] as const },
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends OrdinalOptions> = CorsairPlugin<
	'ordinal',
	typeof OrdinalSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;
type WebhookHooks = NonNullable<Plugin<OrdinalOptions>['webhookHooks']>;
type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};
export type OrdinalOptions = {
	authType?: PickAuth<'api_key'>;
	/** Workspace API key for the default tenant. */
	key?: string;
	hooks?: Plugin<OrdinalOptions>['hooks'];
	webhookHooks?: AfterHooks<WebhookHooks>;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type OrdinalContext = CorsairPluginContext<
	typeof OrdinalSchema,
	OrdinalOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<OrdinalOptions, typeof authConfig>;

export {
	OrdinalSchema,
	endpointSchemas as ordinalEndpointSchemas,
	webhookSchemas as ordinalWebhookSchemas,
};
export type {
	OrdinalEndpointInputs,
	OrdinalEndpointOutputs,
	OrdinalOperationId,
} from './endpoints/types';

const secretMap = z.record(z.uuid(), z.string().min(1));

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function ordinal<const T extends OrdinalOptions>(
	options: OrdinalOptions & T = {} as OrdinalOptions & T,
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
		id: 'ordinal',
		options: { ...options, authType: 'api_key' },
		schema: OrdinalSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		webhookHooks,
		pluginWebhookMatcher: (request) =>
			matchOrdinal(request) &&
			Object.values(webhooks).some((group) =>
				Object.values(group).some((event) => event.match(request)),
			),
		pluginTenantWebhookMatcher: matchOrdinalTenant,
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
			if (source === 'webhook') {
				const [workspaceId, stored] = await Promise.all([
					readStored(() => ctx.keys?.get_workspace_id()),
					readStored(() => ctx.keys?.get_webhook_secrets()),
				]);
				const secrets = secretMap.safeParse(parseJson(stored));
				return JSON.stringify({
					workspaceId,
					secrets: secrets.success
						? Object.values(secrets.data).slice(0, 100)
						: [],
				});
			}
			const stored = await readStored(() => ctx.keys?.get_api_key());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('ordinal', 'api_key');
			return key;
		},
	};
}
