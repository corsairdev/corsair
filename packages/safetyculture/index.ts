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
import { SafetycultureSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const safetycultureAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type SafetyculturePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	/** The signature secret of your organization. Mitti shows it at GET /webhooks/v1/token. */
	webhookSecret?: string;
	webhookHooks?: SafetyculturePlugin<SafetyculturePluginOptions>['webhookHooks'];
	hooks?: SafetyculturePlugin<SafetyculturePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SafetycultureContext = CorsairPluginContext<
	typeof SafetycultureSchema,
	SafetyculturePluginOptions,
	undefined,
	typeof safetycultureAuthConfig
>;
export type SafetycultureBoundEndpoints = BindEndpoints<typeof endpoints>;

export type SafetyculturePlugin<T extends SafetyculturePluginOptions> =
	CorsairPlugin<
		'safetyculture',
		typeof SafetycultureSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof defaultAuthType,
		typeof safetycultureAuthConfig
	>;

export { endpointSchemas as safetycultureEndpointSchemas };

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function safetyculture<const T extends SafetyculturePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: SafetyculturePluginOptions & T = {} as SafetyculturePluginOptions &
		T,
): SafetyculturePlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'safetyculture',
		authConfig: safetycultureAuthConfig,
		schema: SafetycultureSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: protect(options.webhookHooks),
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
		pluginWebhookMatcher: match,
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
				SafetyculturePluginOptions,
				typeof safetycultureAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup. A stored value always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				let saved: string | null | undefined;
				try {
					saved = await ctx.keys?.get_webhook_signature?.();
				} catch (error) {
					if (!(error instanceof Error && /no dek found/i.test(error.message)))
						throw error;
				}
				return (
					saved ??
					(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
						? options.webhookSecret
						: undefined) ??
					''
				);
			}
			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('safetyculture', 'api_key');
			return key;
		},
	};
}
