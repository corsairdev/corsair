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
import { SendblueSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const sendblueAuthConfig = {
	api_key: { account: ['key_id'] as const },
} as const satisfies PluginAuthConfig;

export type SendbluePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key ID. */
	keyId?: string;
	/** API secret key. */
	key?: string;
	/** Signing secret of the webhook. */
	webhookSecret?: string;
	hooks?: SendbluePlugin<SendbluePluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SendblueContext = CorsairPluginContext<
	typeof SendblueSchema,
	SendbluePluginOptions,
	undefined,
	typeof sendblueAuthConfig
>;
export type SendblueBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SendbluePlugin<T extends SendbluePluginOptions> = CorsairPlugin<
	'sendblue',
	typeof SendblueSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof sendblueAuthConfig
>;

export { endpointSchemas as sendblueEndpointSchemas };
export {
	sendblueEndpointInputSchemas,
	sendblueEndpointOutputSchemas,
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

export function sendblue<const T extends SendbluePluginOptions>(
	incoming: SendbluePluginOptions & T = {} as SendbluePluginOptions & T,
): SendbluePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sendblue',
		authConfig: sendblueAuthConfig,
		schema: SendblueSchema,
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
			ctx: KeyBuilderContext<SendbluePluginOptions, typeof sendblueAuthConfig>,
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
					throw new AuthMissingError('sendblue', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			// Stored credentials are used together or not at all. Half of them is never completed from the options.
			const stored = {
				keyId: await storedValue(() => ctx.keys?.get_key_id?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			const given: Partial<Record<keyof typeof stored, string>> = Object.values(
				stored,
			).some(Boolean)
				? stored
				: fallback
					? options
					: {};
			const { keyId } = given;
			if (!keyId || /[^!-~]/.test(keyId))
				throw new AuthMissingError('sendblue', 'key_id');
			const { key } = given;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('sendblue', 'api_key');
			return JSON.stringify({ keyId, key });
		},
	};
}
