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
	maildroppaEndpointMeta,
	maildroppaEndpointSchemas,
	maildroppaEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MaildroppaSchema } from './schema';
import {
	authenticatedHooks,
	maildroppaWebhookSchemas,
	maildroppaWebhooks,
	matchWebhook,
	webhookContract,
} from './webhooks';

export const maildroppaAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MaildroppaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookHooks?: MaildroppaPlugin<MaildroppaPluginOptions>['webhookHooks'];
	hooks?: MaildroppaPlugin<MaildroppaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof maildroppaEndpoints>;
};

export type MaildroppaContext = CorsairPluginContext<
	typeof MaildroppaSchema,
	MaildroppaPluginOptions,
	undefined,
	typeof maildroppaAuthConfig
>;
export type MaildroppaBoundEndpoints = BindEndpoints<
	typeof maildroppaEndpoints
>;

export type MaildroppaPlugin<T extends MaildroppaPluginOptions> = CorsairPlugin<
	'maildroppa',
	typeof MaildroppaSchema,
	typeof maildroppaEndpoints,
	typeof maildroppaWebhooks,
	T,
	'api_key',
	typeof maildroppaAuthConfig
>;

export { maildroppaEndpointSchemas };

export function maildroppa<const T extends MaildroppaPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: MaildroppaPluginOptions & T = {} as MaildroppaPluginOptions & T,
): MaildroppaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'maildroppa',
		authConfig: maildroppaAuthConfig,
		schema: MaildroppaSchema,
		options,
		hooks: options.hooks,
		endpoints: maildroppaEndpoints,
		webhooks: maildroppaWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: maildroppaWebhookSchemas,
		endpointMeta: maildroppaEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof maildroppaEndpoints
		>,
		endpointSchemas: maildroppaEndpointSchemas,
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
				MaildroppaPluginOptions,
				typeof maildroppaAuthConfig
			>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('maildroppa', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	maildroppaEndpointInputSchemas,
	maildroppaEndpointOutputSchemas,
} from './endpoints/types';
