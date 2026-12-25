import type {
	BindEndpoints,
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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { ChatbaseSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const chatbaseAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type ChatbasePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from Workspace settings. */
	key?: string;
	/** Secret of the Chatbase webhooks. */
	webhookSecret?: string;
	hooks?: ChatbasePlugin<ChatbasePluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ChatbaseContext = CorsairPluginContext<
	typeof ChatbaseSchema,
	ChatbasePluginOptions,
	undefined,
	typeof chatbaseAuthConfig
>;
export type ChatbaseBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ChatbasePlugin<T extends ChatbasePluginOptions> = CorsairPlugin<
	'chatbase',
	typeof ChatbaseSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof chatbaseAuthConfig
>;

export { endpointSchemas as chatbaseEndpointSchemas };
export {
	chatbaseEndpointInputSchemas,
	chatbaseEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function chatbase<const T extends ChatbasePluginOptions>(
	incoming: ChatbasePluginOptions & T = {} as ChatbasePluginOptions & T,
): ChatbasePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'chatbase',
		authConfig: chatbaseAuthConfig,
		schema: ChatbaseSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(options.webhookHooks),
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<ChatbasePluginOptions, typeof chatbaseAuthConfig>,
			source,
		) => {
			// Options belong to the default connection only, never to another account.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('chatbase', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('chatbase', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
