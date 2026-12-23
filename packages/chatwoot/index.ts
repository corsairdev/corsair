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
import { ChatwootSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const chatwootAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type ChatwootPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	baseUrl?: string;
	webhookSecret?: string;
	hooks?: ChatwootPlugin<ChatwootPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ChatwootContext = CorsairPluginContext<
	typeof ChatwootSchema,
	ChatwootPluginOptions,
	undefined,
	typeof chatwootAuthConfig
>;
export type ChatwootBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ChatwootPlugin<T extends ChatwootPluginOptions> = CorsairPlugin<
	'chatwoot',
	typeof ChatwootSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof chatwootAuthConfig
>;

export { endpointSchemas as chatwootEndpointSchemas };
export {
	chatwootEndpointInputSchemas,
	chatwootEndpointOutputSchemas,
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

export function chatwoot<const T extends ChatwootPluginOptions>(
	incoming: ChatwootPluginOptions & T = {} as ChatwootPluginOptions & T,
): ChatwootPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'chatwoot',
		authConfig: chatwootAuthConfig,
		schema: ChatwootSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),
		endpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
			ctx: KeyBuilderContext<ChatwootPluginOptions, typeof chatwootAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('chatwoot', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('chatwoot', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl : undefined);
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('chatwoot', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
