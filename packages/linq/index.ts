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
	linqEndpointMeta,
	linqEndpointSchemas,
	linqEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { LinqSchema } from './schema';
import {
	authenticatedHooks,
	linqWebhookSchemas,
	linqWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const linqAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type LinqPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookHooks?: LinqPlugin<LinqPluginOptions>['webhookHooks'];
	hooks?: LinqPlugin<LinqPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof linqEndpoints>;
};

export type LinqContext = CorsairPluginContext<
	typeof LinqSchema,
	LinqPluginOptions,
	undefined,
	typeof linqAuthConfig
>;
export type LinqBoundEndpoints = BindEndpoints<typeof linqEndpoints>;

export type LinqPlugin<T extends LinqPluginOptions> = CorsairPlugin<
	'linq',
	typeof LinqSchema,
	typeof linqEndpoints,
	typeof linqWebhooks,
	T,
	'api_key',
	typeof linqAuthConfig
>;

export { linqEndpointSchemas };

export function linq<const T extends LinqPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: LinqPluginOptions & T = {} as LinqPluginOptions & T,
): LinqPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'linq',
		authConfig: linqAuthConfig,
		schema: LinqSchema,
		options,
		hooks: options.hooks,
		endpoints: linqEndpoints,
		webhooks: linqWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: linqWebhookSchemas,
		endpointMeta: linqEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof linqEndpoints
		>,
		endpointSchemas: linqEndpointSchemas,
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
			ctx: KeyBuilderContext<LinqPluginOptions, typeof linqAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('linq', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	linqEndpointInputSchemas,
	linqEndpointOutputSchemas,
} from './endpoints/types';
