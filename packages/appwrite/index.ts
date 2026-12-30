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
	appwriteEndpointMeta,
	appwriteEndpointSchemas,
	appwriteEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { AppwriteSchema } from './schema';
import {
	appwriteWebhookSchemas,
	appwriteWebhooks,
	authenticatedHooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const appwriteAuthConfig = {
	api_key: { account: ['project_id', 'region'] as const },
} as const satisfies PluginAuthConfig;

export type AppwritePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	projectId?: string;
	region?: string;
	webhookHooks?: AppwritePlugin<AppwritePluginOptions>['webhookHooks'];
	hooks?: AppwritePlugin<AppwritePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof appwriteEndpoints>;
};

export type AppwriteContext = CorsairPluginContext<
	typeof AppwriteSchema,
	AppwritePluginOptions,
	undefined,
	typeof appwriteAuthConfig
>;
export type AppwriteBoundEndpoints = BindEndpoints<typeof appwriteEndpoints>;

export type AppwritePlugin<T extends AppwritePluginOptions> = CorsairPlugin<
	'appwrite',
	typeof AppwriteSchema,
	typeof appwriteEndpoints,
	typeof appwriteWebhooks,
	T,
	'api_key',
	typeof appwriteAuthConfig
>;

export { appwriteEndpointSchemas };

export function appwrite<const T extends AppwritePluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: AppwritePluginOptions & T = {} as AppwritePluginOptions & T,
): AppwritePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'appwrite',
		authConfig: appwriteAuthConfig,
		schema: AppwriteSchema,
		options,
		hooks: options.hooks,
		endpoints: appwriteEndpoints,
		webhooks: appwriteWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: appwriteWebhookSchemas,
		endpointMeta: appwriteEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof appwriteEndpoints
		>,
		endpointSchemas: appwriteEndpointSchemas,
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
			ctx: KeyBuilderContext<AppwritePluginOptions, typeof appwriteAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('appwrite', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options);
		},
	};
}

export {
	appwriteEndpointInputSchemas,
	appwriteEndpointOutputSchemas,
} from './endpoints/types';
