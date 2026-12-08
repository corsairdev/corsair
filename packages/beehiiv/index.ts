import type {
	BindEndpoints,
	CorsairEndpoint,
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
import { tryGetStoredKey } from './client';
import {
	beehiivEndpointSchemas,
	beehiivEndpointsNested,
	beehiivEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BeehiivEndpointInputs,
	BeehiivEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BeehiivSchema } from './schema';
import {
	beehiivWebhookSchemas,
	beehiivWebhooks,
	matchBeehiivTenantWebhook,
	matchBeehiivWebhook,
} from './webhooks';

const tokenUrl = 'https://app.beehiiv.com/oauth/token';
const defaultScopes = [
	'automations:read',
	'automations:write',
	'complimentary_access:read',
	'condition_sets:read',
	'custom_fields:read',
	'custom_fields:write',
	'data_deletion:read',
	'data_deletion:write',
	'identify:read',
	'newsletter_lists:read',
	'newsletter_lists:write',
	'podcasts:read',
	'podcasts:write',
	'polls:read',
	'posts:read',
	'posts:write',
	'publication_fields:read',
	'publication_fields:write',
	'publications:read',
	'publications:write',
	'referral_program:read',
	'segments:read',
	'segments:write',
	'subscriptions:read',
	'subscriptions:write',
	'tiers:read',
	'tiers:write',
	'webhooks:read',
	'webhooks:write',
] as const;

export type BeehiivPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Override the scopes requested when using an OAuth app. */
	scopes?: string[];
	/** Svix signing secret from Settings > Webhooks. */
	webhookSecret?: string;
	webhookHooks?: InternalBeehiivPlugin['webhookHooks'];
	/** A beehiiv workspace API key. Restrict it to the intended publications when possible. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.beehiiv.com/v2.
	 */
	baseUrl?: string;
	hooks?: InternalBeehiivPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof beehiivEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const beehiivAuthConfig = {
	api_key: { account: ['publication_id'] },
	oauth_2: { account: ['publication_id'] },
} as const satisfies PluginAuthConfig;

export type BeehiivContext = CorsairPluginContext<
	typeof BeehiivSchema,
	BeehiivPluginOptions,
	undefined,
	typeof beehiivAuthConfig
>;

export type BeehiivKeyBuilderContext = KeyBuilderContext<
	BeehiivPluginOptions,
	typeof beehiivAuthConfig
>;

export type BeehiivBoundEndpoints = BindEndpoints<
	typeof beehiivEndpointsNested
>;

export type BeehiivEndpoints = {
	[Id in keyof BeehiivEndpointOutputs]: CorsairEndpoint<
		BeehiivContext,
		BeehiivEndpointInputs[Id],
		BeehiivEndpointOutputs[Id]
	>;
};

export { beehiivEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const beehiivEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof beehiivEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBeehiivPlugin<T extends BeehiivPluginOptions> = CorsairPlugin<
	'beehiiv',
	typeof BeehiivSchema,
	typeof beehiivEndpointsNested,
	typeof beehiivWebhooks,
	T,
	typeof defaultAuthType,
	typeof beehiivAuthConfig
>;

export type InternalBeehiivPlugin = BaseBeehiivPlugin<BeehiivPluginOptions>;

export type ExternalBeehiivPlugin<T extends BeehiivPluginOptions> =
	BaseBeehiivPlugin<T>;

export function beehiiv<const T extends BeehiivPluginOptions>(
	// Safe: every BeehiivPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BeehiivPluginOptions & T = {} as BeehiivPluginOptions & T,
): ExternalBeehiivPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'beehiiv',
		schema: BeehiivSchema,
		options: options,
		hooks: options.hooks,
		endpoints: beehiivEndpointsNested,
		webhooks: beehiivWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: beehiivWebhookSchemas,
		oauthConfig: {
			providerName: 'beehiiv',
			authUrl: 'https://app.beehiiv.com/oauth/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			scopes: options.scopes ?? [...defaultScopes],
		},
		authConfig: beehiivAuthConfig,
		endpointMeta: beehiivEndpointMeta,
		endpointSchemas: beehiivEndpointSchemas,
		pluginWebhookMatcher: matchBeehiivWebhook,
		pluginTenantWebhookMatcher: matchBeehiivTenantWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: BeehiivKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					ctx.tenantId === 'default' && options.webhookSecret
						? options.webhookSecret
						: await tryGetStoredKey(() => ctx.keys.get_webhook_signature());
				if (!secret) throw new AuthMissingError('beehiiv', 'webhook_signature');
				return secret;
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'beehiiv',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('beehiiv', 'api_key');
			return storedKey;
		},
	} satisfies InternalBeehiivPlugin;
}

export {
	BEEHIIV_OPERATION_IDS,
	createBeehiivOperation,
	getBeehiivInputSchema,
	getBeehiivOutputSchema,
} from './endpoints';
export type {
	BeehiivEndpointInputs,
	BeehiivEndpointOutputs,
	BeehiivJsonValue,
	BeehiivOperationId,
} from './endpoints/types';
export {
	BeehiivEndpointInputSchemas,
	BeehiivEndpointOutputSchemas,
} from './endpoints/types';
