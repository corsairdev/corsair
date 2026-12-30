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
	sendpulseEndpointMeta,
	sendpulseEndpointSchemas,
	sendpulseEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SendPulseSchema } from './schema';
import {
	authenticatedHooks,
	matchWebhook,
	sendpulseWebhookSchemas,
	sendpulseWebhooks,
	webhookContract,
} from './webhooks';

export const sendpulseAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;

export type SendPulsePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	secret?: string;
	webhookHooks?: SendPulsePlugin<SendPulsePluginOptions>['webhookHooks'];
	hooks?: SendPulsePlugin<SendPulsePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sendpulseEndpoints>;
};

export type SendPulseContext = CorsairPluginContext<
	typeof SendPulseSchema,
	SendPulsePluginOptions,
	undefined,
	typeof sendpulseAuthConfig
>;
export type SendPulseBoundEndpoints = BindEndpoints<typeof sendpulseEndpoints>;

export type SendPulsePlugin<T extends SendPulsePluginOptions> = CorsairPlugin<
	'sendpulse',
	typeof SendPulseSchema,
	typeof sendpulseEndpoints,
	typeof sendpulseWebhooks,
	T,
	'api_key',
	typeof sendpulseAuthConfig
>;

export { sendpulseEndpointSchemas };

export function sendpulse<const T extends SendPulsePluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: SendPulsePluginOptions & T = {} as SendPulsePluginOptions & T,
): SendPulsePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sendpulse',
		authConfig: sendpulseAuthConfig,
		schema: SendPulseSchema,
		options,
		hooks: options.hooks,
		endpoints: sendpulseEndpoints,
		webhooks: sendpulseWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: sendpulseWebhookSchemas,
		endpointMeta: sendpulseEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof sendpulseEndpoints
		>,
		endpointSchemas: sendpulseEndpointSchemas,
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
			ctx: KeyBuilderContext<
				SendPulsePluginOptions,
				typeof sendpulseAuthConfig
			>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('sendpulse', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key, options.secret);
		},
	};
}

export {
	sendpulseEndpointInputSchemas,
	sendpulseEndpointOutputSchemas,
} from './endpoints/types';
