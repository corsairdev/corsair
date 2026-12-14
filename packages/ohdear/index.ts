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
	ohdearEndpointMeta,
	ohdearEndpointSchemas,
	ohdearEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OhDearSchema } from './schema';
import {
	authenticatedHooks,
	matchWebhook,
	ohdearWebhookSchemas,
	ohdearWebhooks,
	webhookContract,
} from './webhooks';

export const ohdearAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OhDearPluginOptions = {
	authType?: 'api_key';
	key?: string;
	webhookHooks?: OhDearPlugin<OhDearPluginOptions>['webhookHooks'];
	hooks?: OhDearPlugin<OhDearPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ohdearEndpoints>;
};

export type OhDearContext = CorsairPluginContext<
	typeof OhDearSchema,
	OhDearPluginOptions,
	undefined,
	typeof ohdearAuthConfig
>;
export type OhDearBoundEndpoints = BindEndpoints<typeof ohdearEndpoints>;

export type OhDearPlugin<T extends OhDearPluginOptions> = CorsairPlugin<
	'ohdear',
	typeof OhDearSchema,
	typeof ohdearEndpoints,
	typeof ohdearWebhooks,
	T,
	'api_key',
	typeof ohdearAuthConfig
>;

export { ohdearEndpointSchemas };

export function ohdear<const T extends OhDearPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: OhDearPluginOptions & T = {} as OhDearPluginOptions & T,
): OhDearPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ohdear',
		authConfig: ohdearAuthConfig,
		schema: OhDearSchema,
		options,
		hooks: options.hooks,
		endpoints: ohdearEndpoints,
		webhooks: ohdearWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: ohdearWebhookSchemas,
		endpointMeta: ohdearEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof ohdearEndpoints
		>,
		endpointSchemas: ohdearEndpointSchemas,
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
			ctx: KeyBuilderContext<OhDearPluginOptions, typeof ohdearAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('ohdear', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	ohdearEndpointInputSchemas,
	ohdearEndpointOutputSchemas,
} from './endpoints/types';
