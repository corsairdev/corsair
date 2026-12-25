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
import { MemosSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const memosAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type MemosPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	key?: string;
	hooks?: MemosPlugin<MemosPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MemosContext = CorsairPluginContext<
	typeof MemosSchema,
	MemosPluginOptions,
	undefined,
	typeof memosAuthConfig
>;
export type MemosBoundEndpoints = BindEndpoints<typeof endpoints>;
export type MemosPlugin<T extends MemosPluginOptions> = CorsairPlugin<
	'memos',
	typeof MemosSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof memosAuthConfig
>;

export { endpointSchemas as memosEndpointSchemas };
export {
	memosEndpointInputSchemas,
	memosEndpointOutputSchemas,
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

export function memos<const T extends MemosPluginOptions>(
	incoming: MemosPluginOptions & T = {} as MemosPluginOptions & T,
): MemosPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'memos',
		authConfig: memosAuthConfig,
		schema: MemosSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as MemosPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<MemosPluginOptions, typeof memosAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const saved = await storedValue(() =>
					ctx.keys?.get_webhook_signature?.(),
				);
				// The secret of the options belongs to the server of the options, so it counts only when nothing is stored.
				const others = [
					await storedValue(() => ctx.keys?.get_base_url?.()),
					await storedValue(() => ctx.keys?.get_api_key?.()),
				];
				const secret =
					saved ??
					(fallback && others.every((value) => !value)
						? options.webhookSecret
						: undefined);
				if (!secret) throw new AuthMissingError('memos', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, key } = inline ? options : stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('memos', 'base_url');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('memos', 'api_key');
			return JSON.stringify({ baseUrl, key });
		},
	};
}
