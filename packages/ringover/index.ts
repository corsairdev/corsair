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
import { resolveApiKey } from './client';
import {
	ringoverEndpointMeta,
	ringoverEndpointSchemas,
	ringoverEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { RingoverSchema } from './schema';
import {
	authenticatedHooks,
	matchWebhook,
	ringoverWebhookSchemas,
	ringoverWebhooks,
	webhookContract,
} from './webhooks';

export const ringoverAuthConfig = {
	api_key: { account: ['region'] as const },
} as const satisfies PluginAuthConfig;

export type RingoverPluginOptions = {
	authType?: PickAuth<'api_key'>;
	region?: 'us' | 'eu';
	key?: string;
	webhookHooks?: RingoverPlugin<RingoverPluginOptions>['webhookHooks'];
	hooks?: RingoverPlugin<RingoverPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ringoverEndpoints>;
};

export type RingoverContext = CorsairPluginContext<
	typeof RingoverSchema,
	RingoverPluginOptions,
	undefined,
	typeof ringoverAuthConfig
>;
export type RingoverBoundEndpoints = BindEndpoints<typeof ringoverEndpoints>;

export type RingoverPlugin<T extends RingoverPluginOptions> = CorsairPlugin<
	'ringover',
	typeof RingoverSchema,
	typeof ringoverEndpoints,
	typeof ringoverWebhooks,
	T,
	'api_key',
	typeof ringoverAuthConfig
>;

export { ringoverEndpointSchemas };

export function ringover<const T extends RingoverPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: RingoverPluginOptions & T = {} as RingoverPluginOptions & T,
): RingoverPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ringover',
		authConfig: ringoverAuthConfig,
		schema: RingoverSchema,
		options,
		hooks: options.hooks,
		endpoints: ringoverEndpoints,
		webhooks: ringoverWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: ringoverWebhookSchemas,
		endpointMeta: ringoverEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof ringoverEndpoints
		>,
		endpointSchemas: ringoverEndpointSchemas,
		pluginWebhookMatcher: matchWebhook,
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
			ctx: KeyBuilderContext<RingoverPluginOptions, typeof ringoverAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('ringover', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const apiKey = await resolveApiKey(ctx, options.key);
			const savedRegion = await ctx.keys
				?.get_region?.()
				// A key store can reject with any value. Narrow it before inspecting the message.
				.catch((error: unknown) => {
					if (error instanceof Error && /no dek found/i.test(error.message))
						return undefined;
					throw error;
				});
			const region =
				savedRegion ??
				(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
					? options.region
					: undefined) ??
				'eu';
			return JSON.stringify({ apiKey, region });
		},
	};
}

export {
	ringoverEndpointInputSchemas,
	ringoverEndpointOutputSchemas,
} from './endpoints/types';
