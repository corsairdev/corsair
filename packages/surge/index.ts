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
	surgeEndpointMeta,
	surgeEndpointSchemas,
	surgeEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SurgeSchema } from './schema';
import {
	authenticatedHooks,
	matchTenant,
	matchWebhook,
	surgeWebhookSchemas,
	surgeWebhooks,
	webhookContract,
} from './webhooks';

export const surgeAuthConfig = {
	api_key: { account: ['webhook_account_id'] },
} as const satisfies PluginAuthConfig;

export type SurgePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** For direct delivery with multiple connections, identify the unique Corsair account row for a Surge account. Return null if ambiguous. */
	resolveWebhookAccount?: (
		surgeAccountId: string,
	) => string | null | Promise<string | null>;
	webhookHooks?: SurgePlugin<SurgePluginOptions>['webhookHooks'];
	hooks?: SurgePlugin<SurgePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof surgeEndpoints>;
};

export type SurgeContext = CorsairPluginContext<
	typeof SurgeSchema,
	SurgePluginOptions,
	undefined,
	typeof surgeAuthConfig
>;
export type SurgeBoundEndpoints = BindEndpoints<typeof surgeEndpoints>;

export type SurgePlugin<T extends SurgePluginOptions> = CorsairPlugin<
	'surge',
	typeof SurgeSchema,
	typeof surgeEndpoints,
	typeof surgeWebhooks,
	T,
	'api_key',
	typeof surgeAuthConfig
>;

export { surgeEndpointSchemas };

export function surge<const T extends SurgePluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: SurgePluginOptions & T = {} as SurgePluginOptions & T,
): SurgePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'surge',
		authConfig: surgeAuthConfig,
		schema: SurgeSchema,
		options,
		hooks: options.hooks,
		endpoints: surgeEndpoints,
		webhooks: surgeWebhooks,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		webhookSchemas: surgeWebhookSchemas,
		endpointMeta: surgeEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof surgeEndpoints
		>,
		endpointSchemas: surgeEndpointSchemas,
		pluginWebhookMatcher: matchWebhook,
		pluginTenantWebhookMatcher: matchTenant,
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
			ctx: KeyBuilderContext<SurgePluginOptions, typeof surgeAuthConfig>,
			source,
		) => {
			if (source === 'webhook') {
				const secret = await ctx.keys?.get_webhook_signature?.();
				if (!secret?.trim())
					throw new AuthMissingError('surge', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	surgeEndpointInputSchemas,
	surgeEndpointOutputSchemas,
} from './endpoints/types';
