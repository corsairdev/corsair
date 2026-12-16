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
import { YouCanBookMeSchema } from './schema';
import {
	matchYouCanBookMe,
	matchYouCanBookMeTenant,
	webhookSchemas,
	webhooks,
} from './webhooks/events';

const authConfig = {
	api_key: { account: ['account_id', 'username'] as const },
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends YouCanBookMeOptions> = CorsairPlugin<
	'youcanbookme',
	typeof YouCanBookMeSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;
type WebhookHooks = NonNullable<Plugin<YouCanBookMeOptions>['webhookHooks']>;
type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};
export type YouCanBookMeOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account owner API key for the default tenant. */
	key?: string;
	accountId?: string;
	/** Optional account email address for HTTP Basic auth. */
	username?: string;
	hooks?: Plugin<YouCanBookMeOptions>['hooks'];
	webhookHooks?: AfterHooks<WebhookHooks>;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type YouCanBookMeContext = CorsairPluginContext<
	typeof YouCanBookMeSchema,
	YouCanBookMeOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<YouCanBookMeOptions, typeof authConfig>;

export {
	YouCanBookMeSchema,
	endpointSchemas as youcanbookmeEndpointSchemas,
	webhookSchemas as youcanbookmeWebhookSchemas,
};
export type {
	YouCanBookMeEndpointInputs,
	YouCanBookMeEndpointOutputs,
	YouCanBookMeOperationId,
} from './endpoints/types';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function youcanbookme<const T extends YouCanBookMeOptions>(
	options: YouCanBookMeOptions & T = {} as YouCanBookMeOptions & T,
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
		id: 'youcanbookme',
		options: { ...options, authType: 'api_key' },
		schema: YouCanBookMeSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		webhookHooks,
		pluginWebhookMatcher: (request) =>
			matchYouCanBookMe(request) &&
			Object.values(webhooks).some((group) =>
				Object.values(group).some((event) => event.match(request)),
			),
		pluginTenantWebhookMatcher: matchYouCanBookMeTenant,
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
			const storedAccount = await readStored(() => ctx.keys?.get_account_id());
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			const accountId =
				storedAccount || (defaultTenant ? options.accountId : undefined);
			if (source === 'webhook') {
				const secret = await readStored(() =>
					ctx.keys?.get_webhook_signature(),
				);
				return JSON.stringify({ accountId, secret });
			}
			const [stored, storedUsername] = await Promise.all([
				readStored(() => ctx.keys?.get_api_key()),
				readStored(() => ctx.keys?.get_username()),
			]);
			const token = stored || (defaultTenant ? options.key : undefined);
			const username =
				storedUsername || (defaultTenant ? options.username : undefined);
			if (!token) throw new AuthMissingError('youcanbookme', 'api_key');
			return JSON.stringify({ token, accountId, username });
		},
	};
}
