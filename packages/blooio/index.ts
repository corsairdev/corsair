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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveApiKey } from './client';
import {
	blooioEndpointMeta,
	blooioEndpointSchemas,
	blooioEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { authorization, tokenUrl } from './oauth';
import { BlooioSchema } from './schema';
import {
	authenticatedHooks,
	blooioWebhookSchemas,
	blooioWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const blooioAuthConfig = {
	api_key: {},
	oauth_2: { account: ['organization_id'] },
} as const satisfies PluginAuthConfig;

export type BlooioPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookHooks?: BlooioPlugin<BlooioPluginOptions>['webhookHooks'];
	hooks?: BlooioPlugin<BlooioPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof blooioEndpoints>;
};

export type BlooioContext = CorsairPluginContext<
	typeof BlooioSchema,
	BlooioPluginOptions,
	undefined,
	typeof blooioAuthConfig
>;
export type BlooioBoundEndpoints = BindEndpoints<typeof blooioEndpoints>;

export type BlooioPlugin<T extends BlooioPluginOptions> = CorsairPlugin<
	'blooio',
	typeof BlooioSchema,
	typeof blooioEndpoints,
	typeof blooioWebhooks,
	T,
	'api_key',
	typeof blooioAuthConfig
>;

export { blooioEndpointSchemas };

export function blooio<const T extends BlooioPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: BlooioPluginOptions & T = {} as BlooioPluginOptions & T,
): BlooioPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'blooio',
		authConfig: blooioAuthConfig,
		oauthConfig: authorization(),
		schema: BlooioSchema,
		options,
		hooks: options.hooks,
		endpoints: blooioEndpoints,
		webhooks: blooioWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: blooioWebhookSchemas,
		endpointMeta: blooioEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof blooioEndpoints
		>,
		endpointSchemas: blooioEndpointSchemas,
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
			ctx: KeyBuilderContext<BlooioPluginOptions, typeof blooioAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('blooio', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (options.authType === 'oauth_2' && ctx.authType !== 'oauth_2')
				throw new AuthMissingError('blooio', 'oauth_2');
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('blooio', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'blooio',
					tokenUrl,
					tokenAuthMethod: 'body',
					bodyFormat: 'json',
				});
			}
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	blooioEndpointInputSchemas,
	blooioEndpointOutputSchemas,
} from './endpoints/types';

export { exchangeBlooioCode } from './oauth';
