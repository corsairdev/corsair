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
	clerkEndpointMeta,
	clerkEndpointSchemas,
	clerkEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ClerkSchema } from './schema';
import {
	authenticatedHooks,
	clerkWebhookSchemas,
	clerkWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const clerkAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ClerkPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: ClerkPlugin<ClerkPluginOptions>['webhookHooks'];
	hooks?: ClerkPlugin<ClerkPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof clerkEndpoints>;
};

export type ClerkContext = CorsairPluginContext<
	typeof ClerkSchema,
	ClerkPluginOptions,
	undefined,
	typeof clerkAuthConfig
>;
export type ClerkBoundEndpoints = BindEndpoints<typeof clerkEndpoints>;

export type ClerkPlugin<T extends ClerkPluginOptions> = CorsairPlugin<
	'clerk',
	typeof ClerkSchema,
	typeof clerkEndpoints,
	typeof clerkWebhooks,
	T,
	'api_key',
	typeof clerkAuthConfig
>;

export { clerkEndpointSchemas };

export function clerk<const T extends ClerkPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: ClerkPluginOptions & T = {} as ClerkPluginOptions & T,
): ClerkPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'clerk',
		authConfig: clerkAuthConfig,
		schema: ClerkSchema,
		options,
		hooks: options.hooks,
		endpoints: clerkEndpoints,
		webhooks: clerkWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: clerkWebhookSchemas,
		endpointMeta: clerkEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof clerkEndpoints
		>,
		endpointSchemas: clerkEndpointSchemas,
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
			ctx: KeyBuilderContext<ClerkPluginOptions, typeof clerkAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('clerk', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	clerkEndpointInputSchemas,
	clerkEndpointOutputSchemas,
} from './endpoints/types';
