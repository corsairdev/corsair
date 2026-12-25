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

import type { Credential } from './auth';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { GuestySchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const guestyAuthConfig = {
	// refresh_token holds the current access token. No form asks for a field of
	// that name, and Guesty has none of its own.
	api_key: { account: ['client_id', 'refresh_token'] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type GuestyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** Client ID of the application in Guesty. `key` is its client secret. */
	clientId?: string;
	/** The signing secret of the webhook, which starts with whsec_. */
	webhookSecret?: string;
	webhookHooks?: GuestyPlugin<GuestyPluginOptions>['webhookHooks'];
	hooks?: GuestyPlugin<GuestyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GuestyContext = CorsairPluginContext<
	typeof GuestySchema,
	GuestyPluginOptions,
	undefined,
	typeof guestyAuthConfig
>;
export type GuestyBoundEndpoints = BindEndpoints<typeof endpoints>;

export type GuestyPlugin<T extends GuestyPluginOptions> = CorsairPlugin<
	'guesty',
	typeof GuestySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof guestyAuthConfig
>;

export { endpointSchemas as guestyEndpointSchemas };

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

export function guesty<const T extends GuestyPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: GuestyPluginOptions & T = {} as GuestyPluginOptions & T,
): GuestyPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'guesty',
		authConfig: guestyAuthConfig,
		schema: GuestySchema,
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
			ctx: KeyBuilderContext<GuestyPluginOptions, typeof guestyAuthConfig>,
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
				throw new AuthMissingError('guesty', 'api_key');
			const clientId =
				(await stored(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined);
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('guesty', 'client_id');
			// The last token, saved by auth.ts.
			const saved = await stored(() => ctx.keys?.get_refresh_token?.());
			const credential: Credential = { clientId, clientSecret: key, saved };
			return JSON.stringify(credential);
		},
	};
}
