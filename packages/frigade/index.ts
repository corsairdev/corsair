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
	frigadeEndpointMeta,
	frigadeEndpointSchemas,
	frigadeEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FrigadeSchema } from './schema';
import {
	authenticatedHooks,
	frigadeWebhookSchemas,
	frigadeWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const frigadeAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type FrigadePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookHooks?: FrigadePlugin<FrigadePluginOptions>['webhookHooks'];
	hooks?: FrigadePlugin<FrigadePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof frigadeEndpoints>;
};

export type FrigadeContext = CorsairPluginContext<
	typeof FrigadeSchema,
	FrigadePluginOptions,
	undefined,
	typeof frigadeAuthConfig
>;
export type FrigadeBoundEndpoints = BindEndpoints<typeof frigadeEndpoints>;

export type FrigadePlugin<T extends FrigadePluginOptions> = CorsairPlugin<
	'frigade',
	typeof FrigadeSchema,
	typeof frigadeEndpoints,
	typeof frigadeWebhooks,
	T,
	'api_key',
	typeof frigadeAuthConfig
>;

export { frigadeEndpointSchemas };

export function frigade<const T extends FrigadePluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: FrigadePluginOptions & T = {} as FrigadePluginOptions & T,
): FrigadePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'frigade',
		authConfig: frigadeAuthConfig,
		schema: FrigadeSchema,
		options,
		hooks: options.hooks,
		endpoints: frigadeEndpoints,
		webhooks: frigadeWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: frigadeWebhookSchemas,
		endpointMeta: frigadeEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof frigadeEndpoints
		>,
		endpointSchemas: frigadeEndpointSchemas,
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
			ctx: KeyBuilderContext<FrigadePluginOptions, typeof frigadeAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('frigade', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	frigadeEndpointInputSchemas,
	frigadeEndpointOutputSchemas,
} from './endpoints/types';
