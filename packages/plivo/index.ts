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
	plivoEndpointMeta,
	plivoEndpointSchemas,
	plivoEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PlivoSchema } from './schema';
import {
	authenticatedHooks,
	matchWebhook,
	plivoWebhookSchemas,
	plivoWebhooks,
	webhookContract,
} from './webhooks';

export const plivoAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;

export type PlivoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	secret?: string;
	webhookHooks?: PlivoPlugin<PlivoPluginOptions>['webhookHooks'];
	hooks?: PlivoPlugin<PlivoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof plivoEndpoints>;
};

export type PlivoContext = CorsairPluginContext<
	typeof PlivoSchema,
	PlivoPluginOptions,
	undefined,
	typeof plivoAuthConfig
>;
export type PlivoBoundEndpoints = BindEndpoints<typeof plivoEndpoints>;

export type PlivoPlugin<T extends PlivoPluginOptions> = CorsairPlugin<
	'plivo',
	typeof PlivoSchema,
	typeof plivoEndpoints,
	typeof plivoWebhooks,
	T,
	'api_key',
	typeof plivoAuthConfig
>;

export { plivoEndpointSchemas };

export function plivo<const T extends PlivoPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: PlivoPluginOptions & T = {} as PlivoPluginOptions & T,
): PlivoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'plivo',
		authConfig: plivoAuthConfig,
		schema: PlivoSchema,
		options,
		hooks: options.hooks,
		endpoints: plivoEndpoints,
		webhooks: plivoWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: plivoWebhookSchemas,
		endpointMeta: plivoEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof plivoEndpoints
		>,
		endpointSchemas: plivoEndpointSchemas,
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
			ctx: KeyBuilderContext<PlivoPluginOptions, typeof plivoAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('plivo', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key, options.secret);
		},
	};
}

export {
	plivoEndpointInputSchemas,
	plivoEndpointOutputSchemas,
} from './endpoints/types';
