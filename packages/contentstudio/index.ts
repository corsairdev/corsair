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
import { ContentstudioSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const contentstudioAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type ContentstudioPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	/** The signing secret of your webhook, which starts with whsec_. */
	webhookSecret?: string;
	webhookHooks?: ContentstudioPlugin<ContentstudioPluginOptions>['webhookHooks'];
	hooks?: ContentstudioPlugin<ContentstudioPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ContentstudioContext = CorsairPluginContext<
	typeof ContentstudioSchema,
	ContentstudioPluginOptions,
	undefined,
	typeof contentstudioAuthConfig
>;
export type ContentstudioBoundEndpoints = BindEndpoints<typeof endpoints>;

export type ContentstudioPlugin<T extends ContentstudioPluginOptions> =
	CorsairPlugin<
		'contentstudio',
		typeof ContentstudioSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof defaultAuthType,
		typeof contentstudioAuthConfig
	>;

export { endpointSchemas as contentstudioEndpointSchemas };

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

export function contentstudio<const T extends ContentstudioPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: ContentstudioPluginOptions & T = {} as ContentstudioPluginOptions &
		T,
): ContentstudioPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'contentstudio',
		authConfig: contentstudioAuthConfig,
		schema: ContentstudioSchema,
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
				ContentstudioPluginOptions,
				typeof contentstudioAuthConfig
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
				throw new AuthMissingError('contentstudio', 'api_key');
			return key;
		},
	};
}
