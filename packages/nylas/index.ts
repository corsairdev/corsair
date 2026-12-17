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
	nylasEndpointMeta,
	nylasEndpointSchemas,
	nylasEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { NylasSchema } from './schema';
import {
	authenticatedHooks,
	matchWebhook,
	nylasWebhookSchemas,
	nylasWebhooks,
	webhookContract,
} from './webhooks';

export const nylasAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type NylasPluginOptions = {
	authType?: PickAuth<'api_key'>;
	region?: 'us' | 'eu';
	key?: string;
	webhookHooks?: NylasPlugin<NylasPluginOptions>['webhookHooks'];
	hooks?: NylasPlugin<NylasPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nylasEndpoints>;
};

export type NylasContext = CorsairPluginContext<
	typeof NylasSchema,
	NylasPluginOptions,
	undefined,
	typeof nylasAuthConfig
>;
export type NylasBoundEndpoints = BindEndpoints<typeof nylasEndpoints>;

export type NylasPlugin<T extends NylasPluginOptions> = CorsairPlugin<
	'nylas',
	typeof NylasSchema,
	typeof nylasEndpoints,
	typeof nylasWebhooks,
	T,
	'api_key',
	typeof nylasAuthConfig
>;

export { nylasEndpointSchemas };

export function nylas<const T extends NylasPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: NylasPluginOptions & T = {} as NylasPluginOptions & T,
): NylasPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'nylas',
		authConfig: nylasAuthConfig,
		schema: NylasSchema,
		options,
		hooks: options.hooks,
		endpoints: nylasEndpoints,
		webhooks: nylasWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: nylasWebhookSchemas,
		endpointMeta: nylasEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof nylasEndpoints
		>,
		endpointSchemas: nylasEndpointSchemas,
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
			ctx: KeyBuilderContext<NylasPluginOptions, typeof nylasAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('nylas', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const apiKey = await resolveApiKey(ctx, options.key);
			return JSON.stringify({ apiKey, region: options.region ?? 'us' });
		},
	};
}

export {
	nylasEndpointInputSchemas,
	nylasEndpointOutputSchemas,
} from './endpoints/types';
