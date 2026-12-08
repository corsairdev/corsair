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
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import { tryGetStoredKey } from './client';
import {
	businesscentralEndpointSchemas,
	businesscentralEndpointsNested,
	businesscentralEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BusinessCentralEndpointInputs,
	BusinessCentralEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BusinessCentralSchema } from './schema';
import {
	businesscentralWebhookSchemas,
	businesscentralWebhooks,
	matchBusinessCentralWebhook,
	matchBusinessCentralWebhookTenant,
} from './webhooks/graph';

export type BusinessCentralPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Optional access token for a short-lived run. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: InternalBusinessCentralPlugin['webhookHooks'];
	/**
	 * Use a trusted API proxy for the default tenant.
	 */
	baseUrl?: string;
	hooks?: InternalBusinessCentralPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof businesscentralEndpointsNested>;
};

export const businesscentralAuthConfig = {
	oauth_2: { account: ['subscription_id'] as const },
	managed: { account: ['subscription_id'] as const },
} as const satisfies PluginAuthConfig;

export type BusinessCentralContext = CorsairPluginContext<
	typeof BusinessCentralSchema,
	BusinessCentralPluginOptions,
	undefined,
	typeof businesscentralAuthConfig
>;

export type BusinessCentralKeyBuilderContext = KeyBuilderContext<
	BusinessCentralPluginOptions,
	typeof businesscentralAuthConfig
>;

export type BusinessCentralBoundEndpoints = BindEndpoints<
	typeof businesscentralEndpointsNested
>;

export type BusinessCentralEndpoints = {
	[Id in keyof BusinessCentralEndpointOutputs]: CorsairEndpoint<
		BusinessCentralContext,
		BusinessCentralEndpointInputs[Id],
		BusinessCentralEndpointOutputs[Id]
	>;
};

export { businesscentralEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const businesscentralEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof businesscentralEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';

export type BaseBusinessCentralPlugin<T extends BusinessCentralPluginOptions> =
	CorsairPlugin<
		'businesscentral',
		typeof BusinessCentralSchema,
		typeof businesscentralEndpointsNested,
		typeof businesscentralWebhooks,
		T,
		typeof defaultAuthType,
		typeof businesscentralAuthConfig
	>;

export type InternalBusinessCentralPlugin =
	BaseBusinessCentralPlugin<BusinessCentralPluginOptions>;

export type ExternalBusinessCentralPlugin<
	T extends BusinessCentralPluginOptions,
> = BaseBusinessCentralPlugin<T>;

export function businesscentral<const T extends BusinessCentralPluginOptions>(
	// Safe: every BusinessCentralPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BusinessCentralPluginOptions &
		T = {} as BusinessCentralPluginOptions & T,
): ExternalBusinessCentralPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'businesscentral',
		schema: BusinessCentralSchema,
		options: options,
		hooks: options.hooks,
		endpoints: businesscentralEndpointsNested,
		webhooks: businesscentralWebhooks,
		webhookSchemas: businesscentralWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: businesscentralAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl,
			scopes: [
				'offline_access',
				'https://api.businesscentral.dynamics.com/Financials.ReadWrite.All',
			],
		},
		endpointMeta: businesscentralEndpointMeta,
		endpointSchemas: businesscentralEndpointSchemas,
		pluginWebhookMatcher: matchBusinessCentralWebhook,
		pluginTenantWebhookMatcher: matchBusinessCentralWebhookTenant,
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
		keyBuilder: async (ctx: BusinessCentralKeyBuilderContext, source) => {
			if (source === 'webhook')
				return (
					((ctx.tenantId ?? 'default') === 'default'
						? options.webhookSecret
						: undefined) ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			if (source !== 'endpoint') return '';
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'businesscentral',
					tokenUrl,
				});
			}
			if (ctx.authType === 'managed' && ctx.hub) {
				const managed = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'businesscentral',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			throw new AuthMissingError('businesscentral', ctx.authType);
		},
	} satisfies InternalBusinessCentralPlugin;
}

export {
	BUSINESSCENTRAL_OPERATION_IDS,
	createBusinessCentralOperation,
	getBusinessCentralInputSchema,
	getBusinessCentralOutputSchema,
} from './endpoints';
export type {
	BusinessCentralEndpointInputs,
	BusinessCentralEndpointOutputs,
	BusinessCentralJsonValue,
	BusinessCentralOperationId,
} from './endpoints/types';
export {
	BusinessCentralEndpointInputSchemas,
	BusinessCentralEndpointOutputSchemas,
} from './endpoints/types';
