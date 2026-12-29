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
	mailchannelsEndpointMeta,
	mailchannelsEndpointSchemas,
	mailchannelsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MailChannelsSchema } from './schema';
import {
	authenticatedHooks,
	mailchannelsWebhookSchemas,
	mailchannelsWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const mailchannelsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MailChannelsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookHooks?: MailChannelsPlugin<MailChannelsPluginOptions>['webhookHooks'];
	hooks?: MailChannelsPlugin<MailChannelsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mailchannelsEndpoints>;
};

export type MailChannelsContext = CorsairPluginContext<
	typeof MailChannelsSchema,
	MailChannelsPluginOptions,
	undefined,
	typeof mailchannelsAuthConfig
>;
export type MailChannelsBoundEndpoints = BindEndpoints<
	typeof mailchannelsEndpoints
>;

export type MailChannelsPlugin<T extends MailChannelsPluginOptions> =
	CorsairPlugin<
		'mailchannels',
		typeof MailChannelsSchema,
		typeof mailchannelsEndpoints,
		typeof mailchannelsWebhooks,
		T,
		'api_key',
		typeof mailchannelsAuthConfig
	>;

export { mailchannelsEndpointSchemas };

export function mailchannels<const T extends MailChannelsPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: MailChannelsPluginOptions & T = {} as MailChannelsPluginOptions & T,
): MailChannelsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mailchannels',
		authConfig: mailchannelsAuthConfig,
		schema: MailChannelsSchema,
		options,
		hooks: options.hooks,
		endpoints: mailchannelsEndpoints,
		webhooks: mailchannelsWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: mailchannelsWebhookSchemas,
		endpointMeta: mailchannelsEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof mailchannelsEndpoints
		>,
		endpointSchemas: mailchannelsEndpointSchemas,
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
				MailChannelsPluginOptions,
				typeof mailchannelsAuthConfig
			>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('mailchannels', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	mailchannelsEndpointInputSchemas,
	mailchannelsEndpointOutputSchemas,
} from './endpoints/types';
