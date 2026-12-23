import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { resolveApiKey } from './client';
import {
	growthbookEndpointMeta,
	growthbookEndpointSchemas,
	growthbookEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GrowthBookSchema } from './schema';
import {
	authenticatedHooks,
	growthbookWebhookSchemas,
	growthbookWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const growthbookAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type GrowthBookPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: GrowthBookPlugin<GrowthBookPluginOptions>['webhookHooks'];
	hooks?: GrowthBookPlugin<GrowthBookPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof growthbookEndpoints>;
};

export type GrowthBookContext = CorsairPluginContext<
	typeof GrowthBookSchema,
	GrowthBookPluginOptions,
	undefined,
	typeof growthbookAuthConfig
>;
export type GrowthBookBoundEndpoints = BindEndpoints<
	typeof growthbookEndpoints
>;

export type GrowthBookPlugin<T extends GrowthBookPluginOptions> = CorsairPlugin<
	'growthbook',
	typeof GrowthBookSchema,
	typeof growthbookEndpoints,
	typeof growthbookWebhooks,
	T,
	'api_key',
	typeof growthbookAuthConfig
>;

export { growthbookEndpointSchemas };

export function growthbook<const T extends GrowthBookPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: GrowthBookPluginOptions & T = {} as GrowthBookPluginOptions & T,
): GrowthBookPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'growthbook',
		authConfig: growthbookAuthConfig,
		schema: GrowthBookSchema,
		options,
		hooks: options.hooks,
		endpoints: growthbookEndpoints,
		webhooks: growthbookWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: growthbookWebhookSchemas,
		endpointMeta: growthbookEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof growthbookEndpoints
		>,
		endpointSchemas: growthbookEndpointSchemas,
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
			ctx: KeyBuilderContext<
				GrowthBookPluginOptions,
				typeof growthbookAuthConfig
			>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('growthbook', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	growthbookEndpointInputSchemas,
	growthbookEndpointOutputSchemas,
} from './endpoints/types';
