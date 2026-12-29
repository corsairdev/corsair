import type {
	BindEndpoints,
	BindWebhooks,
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
import { resolveManagedAccessToken } from 'corsair/hub';
import { ouraTokenUrl as tokenUrl } from './client';
import {
	ouraEndpointMeta,
	ouraEndpointSchemas,
	ouraEndpointsNested,
} from './endpoints/catalog';

import type {
	OuraEndpointInputs,
	OuraEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OuraSchema } from './schema';
import {
	ouraWebhookSchemas,
	SummaryWebhooks,
	webhookContract,
} from './webhooks';

import {
	matchOuraTenantWebhook,
	resolveOuraUser,
} from './webhooks/tenant-matcher';

export { ouraEndpointSchemas } from './endpoints/catalog';
export type { OuraWebhooks } from './webhooks';

export const OURA_SCOPES = [
	'email',
	'personal',
	'daily',
	'heartrate',
	'tag',
	'workout',
	'session',
	'spo2',
	'heart_health',
	'stress',
	'ring_configuration',
] as const;
export type OuraScope = (typeof OURA_SCOPES)[number];

export type OuraPluginOptions = {
	scopes?: readonly OuraScope[];
	/** Subscription changes affect every user of the OAuth app. */
	allowSubscriptionManagement?: boolean;
	webhookVerificationToken?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalOuraPlugin['hooks'];
	webhookHooks?: InternalOuraPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	/**
	 * Permission configuration for the Oura plugin.
	 * Controls which endpoint calls the caller may make.
	 * Overrides use dot-notation paths from the Oura endpoint tree — invalid paths are type errors.
	 */
	permissions?: PluginPermissionsConfig<typeof ouraEndpointsNested>;
};

export type OuraContext = CorsairPluginContext<
	typeof OuraSchema,
	OuraPluginOptions,
	undefined,
	typeof ouraAuthConfig
>;

export type OuraKeyBuilderContext = KeyBuilderContext<
	OuraPluginOptions,
	typeof ouraAuthConfig
>;

export type OuraBoundEndpoints = BindEndpoints<typeof ouraEndpointsNested>;

export type OuraEndpoints = {
	[K in keyof OuraEndpointInputs]: CorsairEndpoint<
		OuraContext,
		OuraEndpointInputs[K],
		OuraEndpointOutputs[K]
	>;
};

const ouraWebhooksNested = { summary: SummaryWebhooks } as const;
export type OuraBoundWebhooks = BindWebhooks<typeof ouraWebhooksNested>;

const defaultAuthType = 'api_key' as const;

export const ouraAuthConfig = {
	managed: {},
	oauth_2: { account: ['user_id'] as const },
	api_key: {
		account: ['user_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseOuraPlugin<T extends OuraPluginOptions> = CorsairPlugin<
	'oura',
	typeof OuraSchema,
	typeof ouraEndpointsNested,
	typeof ouraWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof ouraAuthConfig
> & { requireUniqueWebhookAccount: true };

export type InternalOuraPlugin = BaseOuraPlugin<OuraPluginOptions>;

export type ExternalOuraPlugin<T extends OuraPluginOptions> = BaseOuraPlugin<T>;

export function oura<const T extends OuraPluginOptions>(
	incomingOptions: OuraPluginOptions & T = {} as OuraPluginOptions & T,
): ExternalOuraPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'oura',
		authConfig: ouraAuthConfig,
		oauthConfig: {
			providerName: 'Oura',
			authUrl: 'https://cloud.ouraring.com/oauth/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			pkce: true,
			requiresRegisteredRedirect: true,
			scopes: options.scopes?.length
				? [...new Set(options.scopes)]
				: [...OURA_SCOPES],
		},
		schema: OuraSchema,
		options: options,
		hooks: options.hooks,
		endpoints: ouraEndpointsNested,
		// Oura invokes hooks only after the handler verifies the signature and account.
		webhooks: ouraWebhooksNested,
		webhookSchemas: ouraWebhookSchemas,
		webhookContract: webhookContract(options.webhookVerificationToken),
		endpointMeta: ouraEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof ouraEndpointsNested
		>,
		endpointSchemas: ouraEndpointSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			return 'x-oura-signature' in headers;
		},
		requireUniqueWebhookAccount: true,
		pluginTenantWebhookMatcher: matchOuraTenantWebhook,
		oauthWebhookTenantLinkResolver:
			options.authType === 'oauth_2' && options.webhookVerificationToken
				? async ({ access_token }) => {
						if (!access_token) return null;
						const externalId = await resolveOuraUser(access_token);
						return { linkType: 'user_id', externalId };
					}
				: undefined,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: OuraKeyBuilderContext, source) => {
			const operation = ctx.meteredOperationId;
			const isDefaultTenant =
				(ctx.tenantId ?? 'default') === 'default' && !ctx.hasExplicitAccount;
			if (source === 'endpoint' && operation?.startsWith('subscriptions.')) {
				if (
					!isDefaultTenant ||
					!options.allowSubscriptionManagement ||
					options.authType !== 'oauth_2' ||
					ctx.authType !== 'oauth_2' ||
					!ctx.keys
				)
					throw new Error(
						'Oura subscription management requires an enabled local app on the default account',
					);
				const { client_id, client_secret } =
					await ctx.keys.get_integration_credentials();
				if (!client_id || !client_secret)
					throw new AuthMissingError('oura', 'oauth_2');
				return JSON.stringify({ client_id, client_secret });
			}
			if (options.authType === 'managed') {
				// Hub keeps the OAuth app secret. A managed user token cannot verify webhooks.
				if (source !== 'endpoint' || ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('oura', 'managed');
				return resolveManagedAccessToken(ctx, 'oura');
			}
			if (options.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('oura', 'oauth_2');
				if (source === 'webhook') {
					const secret = (await ctx.keys.get_integration_credentials())
						.client_secret;
					if (!secret) throw new AuthMissingError('oura', 'webhook_signature');
					return secret;
				}
				return getOAuthAccessToken(ctx, {
					plugin: 'oura',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			if (source === 'webhook' && isDefaultTenant && options.webhookSecret) {
				return options.webhookSecret;
			}

			if (source === 'webhook') {
				const res = await ctx.keys?.get_webhook_signature();
				if (!res) {
					throw new Error(
						'[auth-missing:oura:webhook_signature]: Oura webhook signature is missing',
					);
				}
				return res;
			}

			if (source === 'endpoint' && isDefaultTenant && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (!res) {
					throw new AuthMissingError('oura', 'api_key');
				}
				return res;
			}

			throw new AuthMissingError('oura', 'api_key');
		},
	} satisfies InternalOuraPlugin;
}

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	DailyActivityWebhookEvent,
	DailyReadinessWebhookEvent,
	DailySleepWebhookEvent,
	OuraWebhookOutputs,
} from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Endpoint Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	OuraEndpointInputs,
	OuraEndpointOutputs,
	OuraOperationId,
	ProfileGetInput,
	ProfileGetResponse,
	SummaryGetActivityInput,
	SummaryGetActivityResponse,
	SummaryGetReadinessInput,
	SummaryGetReadinessResponse,
	SummaryGetSleepInput,
	SummaryGetSleepResponse,
} from './endpoints/types';
