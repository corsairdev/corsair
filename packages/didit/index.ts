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
	diditEndpointMeta,
	diditEndpointSchemas,
	diditEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { DiditSchema } from './schema';
import {
	authenticatedHooks,
	diditWebhookSchemas,
	diditWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const diditAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type DiditPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookHooks?: DiditPlugin<DiditPluginOptions>['webhookHooks'];
	hooks?: DiditPlugin<DiditPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof diditEndpoints>;
};

export type DiditContext = CorsairPluginContext<
	typeof DiditSchema,
	DiditPluginOptions,
	undefined,
	typeof diditAuthConfig
>;
export type DiditBoundEndpoints = BindEndpoints<typeof diditEndpoints>;

export type DiditPlugin<T extends DiditPluginOptions> = CorsairPlugin<
	'didit',
	typeof DiditSchema,
	typeof diditEndpoints,
	typeof diditWebhooks,
	T,
	'api_key',
	typeof diditAuthConfig
>;

export { diditEndpointSchemas };

export function didit<const T extends DiditPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: DiditPluginOptions & T = {} as DiditPluginOptions & T,
): DiditPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'didit',
		authConfig: diditAuthConfig,
		schema: DiditSchema,
		options,
		hooks: options.hooks,
		endpoints: diditEndpoints,
		webhooks: diditWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: diditWebhookSchemas,
		endpointMeta: diditEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof diditEndpoints
		>,
		endpointSchemas: diditEndpointSchemas,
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
			ctx: KeyBuilderContext<DiditPluginOptions, typeof diditAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('didit', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	diditEndpointInputSchemas,
	diditEndpointOutputSchemas,
} from './endpoints/types';
