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
	sevenioEndpointMeta,
	sevenioEndpointSchemas,
	sevenioEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SevenIoSchema } from './schema';
import {
	authenticatedHooks,
	matchWebhook,
	sevenioWebhookSchemas,
	sevenioWebhooks,
	webhookContract,
} from './webhooks';

export const sevenioAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SevenIoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookHooks?: SevenIoPlugin<SevenIoPluginOptions>['webhookHooks'];
	hooks?: SevenIoPlugin<SevenIoPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sevenioEndpoints>;
};

export type SevenIoContext = CorsairPluginContext<
	typeof SevenIoSchema,
	SevenIoPluginOptions,
	undefined,
	typeof sevenioAuthConfig
>;
export type SevenIoBoundEndpoints = BindEndpoints<typeof sevenioEndpoints>;

export type SevenIoPlugin<T extends SevenIoPluginOptions> = CorsairPlugin<
	'sevenio',
	typeof SevenIoSchema,
	typeof sevenioEndpoints,
	typeof sevenioWebhooks,
	T,
	'api_key',
	typeof sevenioAuthConfig
>;

export { sevenioEndpointSchemas };

export function sevenio<const T extends SevenIoPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: SevenIoPluginOptions & T = {} as SevenIoPluginOptions & T,
): SevenIoPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sevenio',
		authConfig: sevenioAuthConfig,
		schema: SevenIoSchema,
		options,
		hooks: options.hooks,
		endpoints: sevenioEndpoints,
		webhooks: sevenioWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: sevenioWebhookSchemas,
		endpointMeta: sevenioEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof sevenioEndpoints
		>,
		endpointSchemas: sevenioEndpointSchemas,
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
			ctx: KeyBuilderContext<SevenIoPluginOptions, typeof sevenioAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('sevenio', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	sevenioEndpointInputSchemas,
	sevenioEndpointOutputSchemas,
} from './endpoints/types';
