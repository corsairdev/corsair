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
	sequenzyEndpointMeta,
	sequenzyEndpointSchemas,
	sequenzyEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SequenzySchema } from './schema';
import {
	authenticatedHooks,
	matchWebhook,
	sequenzyWebhookSchemas,
	sequenzyWebhooks,
	webhookContract,
} from './webhooks';

export const sequenzyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SequenzyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookHooks?: SequenzyPlugin<SequenzyPluginOptions>['webhookHooks'];
	hooks?: SequenzyPlugin<SequenzyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sequenzyEndpoints>;
};

export type SequenzyContext = CorsairPluginContext<
	typeof SequenzySchema,
	SequenzyPluginOptions,
	undefined,
	typeof sequenzyAuthConfig
>;
export type SequenzyBoundEndpoints = BindEndpoints<typeof sequenzyEndpoints>;

export type SequenzyPlugin<T extends SequenzyPluginOptions> = CorsairPlugin<
	'sequenzy',
	typeof SequenzySchema,
	typeof sequenzyEndpoints,
	typeof sequenzyWebhooks,
	T,
	'api_key',
	typeof sequenzyAuthConfig
>;

export { sequenzyEndpointSchemas };

export function sequenzy<const T extends SequenzyPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: SequenzyPluginOptions & T = {} as SequenzyPluginOptions & T,
): SequenzyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sequenzy',
		authConfig: sequenzyAuthConfig,
		schema: SequenzySchema,
		options,
		hooks: options.hooks,
		endpoints: sequenzyEndpoints,
		webhooks: sequenzyWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: sequenzyWebhookSchemas,
		endpointMeta: sequenzyEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof sequenzyEndpoints
		>,
		endpointSchemas: sequenzyEndpointSchemas,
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
			ctx: KeyBuilderContext<SequenzyPluginOptions, typeof sequenzyAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('sequenzy', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	sequenzyEndpointInputSchemas,
	sequenzyEndpointOutputSchemas,
} from './endpoints/types';
