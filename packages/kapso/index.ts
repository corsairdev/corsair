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
	kapsoEndpointMeta,
	kapsoEndpointSchemas,
	kapsoEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { KapsoSchema } from './schema';
import {
	authenticatedHooks,
	kapsoWebhookSchemas,
	kapsoWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const kapsoAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type KapsoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookHooks?: KapsoPlugin<KapsoPluginOptions>['webhookHooks'];
	hooks?: KapsoPlugin<KapsoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kapsoEndpoints>;
};

export type KapsoContext = CorsairPluginContext<
	typeof KapsoSchema,
	KapsoPluginOptions,
	undefined,
	typeof kapsoAuthConfig
>;
export type KapsoBoundEndpoints = BindEndpoints<typeof kapsoEndpoints>;

export type KapsoPlugin<T extends KapsoPluginOptions> = CorsairPlugin<
	'kapso',
	typeof KapsoSchema,
	typeof kapsoEndpoints,
	typeof kapsoWebhooks,
	T,
	'api_key',
	typeof kapsoAuthConfig
>;

export { kapsoEndpointSchemas };

export function kapso<const T extends KapsoPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: KapsoPluginOptions & T = {} as KapsoPluginOptions & T,
): KapsoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'kapso',
		authConfig: kapsoAuthConfig,
		schema: KapsoSchema,
		options,
		hooks: options.hooks,
		endpoints: kapsoEndpoints,
		webhooks: kapsoWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: kapsoWebhookSchemas,
		endpointMeta: kapsoEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof kapsoEndpoints
		>,
		endpointSchemas: kapsoEndpointSchemas,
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
			ctx: KeyBuilderContext<KapsoPluginOptions, typeof kapsoAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('kapso', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	kapsoEndpointInputSchemas,
	kapsoEndpointOutputSchemas,
} from './endpoints/types';
