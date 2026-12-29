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
import { PorkbunSchema } from './schema';
import type { DeliveryHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const porkbunAuthConfig = {
	api_key: { account: ['secret_api_key'] },
} as const satisfies PluginAuthConfig;

export type PorkbunPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Porkbun API key. A stored account key takes precedence. */
	key?: string;
	secretApiKey?: string;
	/** Fallback signing secret for the default tenant without an explicit account. */
	webhookSecret?: string;
	webhookHooks?: DeliveryHooks;
	hooks?: PorkbunPlugin<PorkbunPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PorkbunContext = CorsairPluginContext<
	typeof PorkbunSchema,
	PorkbunPluginOptions,
	undefined,
	typeof porkbunAuthConfig
>;
export type PorkbunBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PorkbunPlugin<T extends PorkbunPluginOptions> = CorsairPlugin<
	'porkbun',
	typeof PorkbunSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof porkbunAuthConfig
>;

export { endpointSchemas as porkbunEndpointSchemas };
export {
	porkbunEndpointInputSchemas,
	porkbunEndpointOutputSchemas,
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

export function porkbun<const T extends PorkbunPluginOptions>(
	incoming: PorkbunPluginOptions & T = {} as PorkbunPluginOptions & T,
): PorkbunPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'porkbun',
		authConfig: porkbunAuthConfig,
		schema: PorkbunSchema,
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
			ctx: KeyBuilderContext<PorkbunPluginOptions, typeof porkbunAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('porkbun', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const secretApiKey =
				(await storedValue(() => ctx.keys?.get_secret_api_key?.())) ??
				(fallback ? options.secretApiKey?.trim() : undefined);
			if (!secretApiKey)
				throw new AuthMissingError('porkbun', 'secret_api_key');
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('porkbun', 'api_key');
			return JSON.stringify({ key, secretApiKey });
		},
	};
}
