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
import { EztextingSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const eztextingAuthConfig = {
	api_key: { account: ['key_id'] as const },
} as const satisfies PluginAuthConfig;

export type EztextingPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key ID. Starts with ezk_. */
	keyId?: string;
	/** API key secret. */
	key?: string;
	/** Signing secret of the webhooks. */
	webhookSecret?: string;
	hooks?: EztextingPlugin<EztextingPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type EztextingContext = CorsairPluginContext<
	typeof EztextingSchema,
	EztextingPluginOptions,
	undefined,
	typeof eztextingAuthConfig
>;
export type EztextingBoundEndpoints = BindEndpoints<typeof endpoints>;
export type EztextingPlugin<T extends EztextingPluginOptions> = CorsairPlugin<
	'eztexting',
	typeof EztextingSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof eztextingAuthConfig
>;

export { endpointSchemas as eztextingEndpointSchemas };
export {
	eztextingEndpointInputSchemas,
	eztextingEndpointOutputSchemas,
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

export function eztexting<const T extends EztextingPluginOptions>(
	incoming: EztextingPluginOptions & T = {} as EztextingPluginOptions & T,
): EztextingPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'eztexting',
		authConfig: eztextingAuthConfig,
		schema: EztextingSchema,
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
			ctx: KeyBuilderContext<
				EztextingPluginOptions,
				typeof eztextingAuthConfig
			>,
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
					throw new AuthMissingError('eztexting', 'webhook_signature');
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
				throw new AuthMissingError('eztexting', 'key_id');
			const { key } = given;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('eztexting', 'api_key');
			return JSON.stringify({ keyId, key });
		},
	};
}
