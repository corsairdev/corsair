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
import { ClientifySchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const clientifyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type ClientifyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	/** The secret you put in the header X-Clientify-Secret of the webhooks. */
	webhookSecret?: string;
	webhookHooks?: ClientifyPlugin<ClientifyPluginOptions>['webhookHooks'];
	hooks?: ClientifyPlugin<ClientifyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ClientifyContext = CorsairPluginContext<
	typeof ClientifySchema,
	ClientifyPluginOptions,
	undefined,
	typeof clientifyAuthConfig
>;
export type ClientifyBoundEndpoints = BindEndpoints<typeof endpoints>;

export type ClientifyPlugin<T extends ClientifyPluginOptions> = CorsairPlugin<
	'clientify',
	typeof ClientifySchema,
	typeof endpoints,
	typeof webhooks,
	T,
	typeof defaultAuthType,
	typeof clientifyAuthConfig
>;

export { endpointSchemas as clientifyEndpointSchemas };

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

export function clientify<const T extends ClientifyPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: ClientifyPluginOptions & T = {} as ClientifyPluginOptions & T,
): ClientifyPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'clientify',
		authConfig: clientifyAuthConfig,
		schema: ClientifySchema,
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
				ClientifyPluginOptions,
				typeof clientifyAuthConfig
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
				throw new AuthMissingError('clientify', 'api_key');
			return key;
		},
	};
}
