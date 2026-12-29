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
	hireflixEndpointMeta,
	hireflixEndpointSchemas,
	hireflixEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { HireflixSchema } from './schema';
import {
	authenticatedHooks,
	hireflixWebhookSchemas,
	hireflixWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const hireflixAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HireflixPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookHooks?: HireflixPlugin<HireflixPluginOptions>['webhookHooks'];
	hooks?: HireflixPlugin<HireflixPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hireflixEndpoints>;
};

export type HireflixContext = CorsairPluginContext<
	typeof HireflixSchema,
	HireflixPluginOptions,
	undefined,
	typeof hireflixAuthConfig
>;
export type HireflixBoundEndpoints = BindEndpoints<typeof hireflixEndpoints>;

export type HireflixPlugin<T extends HireflixPluginOptions> = CorsairPlugin<
	'hireflix',
	typeof HireflixSchema,
	typeof hireflixEndpoints,
	typeof hireflixWebhooks,
	T,
	'api_key',
	typeof hireflixAuthConfig
>;

export { hireflixEndpointSchemas };

export function hireflix<const T extends HireflixPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: HireflixPluginOptions & T = {} as HireflixPluginOptions & T,
): HireflixPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hireflix',
		authConfig: hireflixAuthConfig,
		schema: HireflixSchema,
		options,
		hooks: options.hooks,
		endpoints: hireflixEndpoints,
		webhooks: hireflixWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: hireflixWebhookSchemas,
		endpointMeta: hireflixEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof hireflixEndpoints
		>,
		endpointSchemas: hireflixEndpointSchemas,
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
			ctx: KeyBuilderContext<HireflixPluginOptions, typeof hireflixAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('hireflix', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	hireflixEndpointInputSchemas,
	hireflixEndpointOutputSchemas,
} from './endpoints/types';
