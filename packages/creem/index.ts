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
	creemEndpointMeta,
	creemEndpointSchemas,
	creemEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CreemSchema } from './schema';
import {
	authenticatedHooks,
	creemWebhookSchemas,
	creemWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const creemAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CreemPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookHooks?: CreemPlugin<CreemPluginOptions>['webhookHooks'];
	hooks?: CreemPlugin<CreemPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof creemEndpoints>;
};

export type CreemContext = CorsairPluginContext<
	typeof CreemSchema,
	CreemPluginOptions,
	undefined,
	typeof creemAuthConfig
>;
export type CreemBoundEndpoints = BindEndpoints<typeof creemEndpoints>;

export type CreemPlugin<T extends CreemPluginOptions> = CorsairPlugin<
	'creem',
	typeof CreemSchema,
	typeof creemEndpoints,
	typeof creemWebhooks,
	T,
	'api_key',
	typeof creemAuthConfig
>;

export { creemEndpointSchemas };

export function creem<const T extends CreemPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: CreemPluginOptions & T = {} as CreemPluginOptions & T,
): CreemPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'creem',
		authConfig: creemAuthConfig,
		schema: CreemSchema,
		options,
		hooks: options.hooks,
		endpoints: creemEndpoints,
		webhooks: creemWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: creemWebhookSchemas,
		endpointMeta: creemEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof creemEndpoints
		>,
		endpointSchemas: creemEndpointSchemas,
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
			ctx: KeyBuilderContext<CreemPluginOptions, typeof creemAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('creem', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	creemEndpointInputSchemas,
	creemEndpointOutputSchemas,
} from './endpoints/types';
