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
import { KiwifySchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const kiwifyAuthConfig = {
	api_key: { account: ['client_id', 'client_secret', 'account_id'] as const },
} as const satisfies PluginAuthConfig;

export type KiwifyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	clientId?: string;
	clientSecret?: string;
	accountId?: string;
	hooks?: KiwifyPlugin<KiwifyPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type KiwifyContext = CorsairPluginContext<
	typeof KiwifySchema,
	KiwifyPluginOptions,
	undefined,
	typeof kiwifyAuthConfig
>;
export type KiwifyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type KiwifyPlugin<T extends KiwifyPluginOptions> = CorsairPlugin<
	'kiwify',
	typeof KiwifySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof kiwifyAuthConfig
>;

export { endpointSchemas as kiwifyEndpointSchemas };
export {
	kiwifyEndpointInputSchemas,
	kiwifyEndpointOutputSchemas,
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

export function kiwify<const T extends KiwifyPluginOptions>(
	incoming: KiwifyPluginOptions & T = {} as KiwifyPluginOptions & T,
): KiwifyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'kiwify',
		authConfig: kiwifyAuthConfig,
		schema: KiwifySchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as KiwifyPlugin<T>['webhookHooks'],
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
			ctx: KeyBuilderContext<KiwifyPluginOptions, typeof kiwifyAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('kiwify', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const stored = {
				clientId: await storedValue(() => ctx.keys?.get_client_id?.()),
				clientSecret: await storedValue(() => ctx.keys?.get_client_secret?.()),
				accountId: await storedValue(() => ctx.keys?.get_account_id?.()),
			};
			// Stored values and options are never mixed: options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { clientId, clientSecret, accountId } = inline ? options : stored;
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('kiwify', 'client_id');
			if (!clientSecret || /[^!-~]/.test(clientSecret))
				throw new AuthMissingError('kiwify', 'client_secret');
			if (!accountId || /[^!-~]/.test(accountId))
				throw new AuthMissingError('kiwify', 'account_id');
			return JSON.stringify({ clientId, clientSecret, accountId });
		},
	};
}
