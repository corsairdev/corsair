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
import { BackblazeSchema } from './schema';
import type { DeliveryHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const backblazeAuthConfig = {
	api_key: { account: ['key_id'] },
} as const satisfies PluginAuthConfig;

export type BackblazePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Backblaze API key. A stored account key takes precedence. */
	key?: string;
	keyId?: string;
	/** Fallback signing secret for the default tenant without an explicit account. */
	webhookSecret?: string;
	webhookHooks?: DeliveryHooks;
	hooks?: BackblazePlugin<BackblazePluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BackblazeContext = CorsairPluginContext<
	typeof BackblazeSchema,
	BackblazePluginOptions,
	undefined,
	typeof backblazeAuthConfig
>;
export type BackblazeBoundEndpoints = BindEndpoints<typeof endpoints>;
export type BackblazePlugin<T extends BackblazePluginOptions> = CorsairPlugin<
	'backblaze',
	typeof BackblazeSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof backblazeAuthConfig
>;

export { endpointSchemas as backblazeEndpointSchemas };
export {
	backblazeEndpointInputSchemas,
	backblazeEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function backblaze<const T extends BackblazePluginOptions>(
	incoming: BackblazePluginOptions & T = {} as BackblazePluginOptions & T,
): BackblazePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'backblaze',
		authConfig: backblazeAuthConfig,
		schema: BackblazeSchema,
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
			ctx: KeyBuilderContext<
				BackblazePluginOptions,
				typeof backblazeAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('backblaze', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const keyId =
				(await storedValue(() => ctx.keys?.get_key_id?.())) ??
				(fallback ? options.keyId?.trim() : undefined);
			if (!keyId) throw new AuthMissingError('backblaze', 'key_id');
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('backblaze', 'api_key');
			return JSON.stringify({ key, keyId });
		},
	};
}
