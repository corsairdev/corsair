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
import type { ZohoBillingRegion } from './auth';
import {
	resolveZohoBillingRegion,
	zohobillingOAuthAuthUrl,
	zohobillingOAuthScopes,
	zohobillingOAuthTokenUrl,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	zohobillingEndpointMeta as generatedEndpointMeta,
	zohobillingEndpointSchemas,
	zohobillingEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoBillingEndpointInputs,
	ZohoBillingEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoBillingSchema } from './schema';
import {
	matchZohoBillingTenantWebhook,
	matchZohoBillingWebhook,
	zohobillingWebhookSchemas,
	zohobillingWebhooks,
} from './webhooks';

export type ZohoBillingPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	region?: ZohoBillingRegion;
	webhookHooks?: InternalZohoBillingPlugin['webhookHooks'];
	hooks?: InternalZohoBillingPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohobillingEndpointsNested>;
};

/** Accounts keep their Zoho API domain alongside their OAuth token. */
export const zohobillingAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

export type ZohoBillingContext = CorsairPluginContext<
	typeof ZohoBillingSchema,
	ZohoBillingPluginOptions,
	undefined,
	typeof zohobillingAuthConfig
>;

export type ZohoBillingKeyBuilderContext = KeyBuilderContext<
	ZohoBillingPluginOptions,
	typeof zohobillingAuthConfig
>;

export type ZohoBillingBoundEndpoints = BindEndpoints<
	typeof zohobillingEndpointsNested
>;

export type ZohoBillingEndpoints = {
	[Id in keyof ZohoBillingEndpointOutputs]: CorsairEndpoint<
		ZohoBillingContext,
		ZohoBillingEndpointInputs[Id],
		ZohoBillingEndpointOutputs[Id]
	>;
};

export { zohobillingEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohobillingEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohobillingEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoBillingPlugin<T extends ZohoBillingPluginOptions> =
	CorsairPlugin<
		'zohobilling',
		typeof ZohoBillingSchema,
		typeof zohobillingEndpointsNested,
		typeof zohobillingWebhooks,
		T,
		typeof defaultAuthType,
		typeof zohobillingAuthConfig
	>;

export type InternalZohoBillingPlugin =
	BaseZohoBillingPlugin<ZohoBillingPluginOptions>;

export type ExternalZohoBillingPlugin<T extends ZohoBillingPluginOptions> =
	BaseZohoBillingPlugin<T>;

export function zohobilling<const T extends ZohoBillingPluginOptions>(
	// Safe: every ZohoBillingPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoBillingPluginOptions &
		T = {} as ZohoBillingPluginOptions & T,
): ExternalZohoBillingPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohobilling',
		schema: ZohoBillingSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohobillingEndpointsNested,
		webhooks: zohobillingWebhooks,
		webhookSchemas: zohobillingWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zohobillingAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Billing',
			authUrl: zohobillingOAuthAuthUrl(options.region),
			tokenUrl: zohobillingOAuthTokenUrl(options.region),
			scopes: [zohobillingOAuthScopes.join(',')],
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohobillingEndpointMeta,
		endpointSchemas: zohobillingEndpointSchemas,
		pluginWebhookMatcher: matchZohoBillingWebhook,
		pluginTenantWebhookMatcher: matchZohoBillingTenantWebhook,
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
		keyBuilder: async (ctx: ZohoBillingKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await tryGetStoredKey(() =>
					ctx.keys.get_webhook_signature(),
				);
				if (!secret?.trim())
					throw new AuthMissingError('zohobilling', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohobilling:managed]: Hub config is required for managed auth.',
					);
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'zohobilling',
					tenantId: ctx.tenantId,
				};
				const { accessToken } = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return accessToken;
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'zohobilling',
				tokenUrl: zohobillingOAuthTokenUrl(await resolveZohoBillingRegion(ctx)),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoBillingPlugin;
}

export type { ZohoBillingRegion } from './auth';
export {
	createZohoBillingOperation,
	getZohoBillingInputSchema,
	getZohoBillingOutputSchema,
	ZOHOBILLING_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoBillingEndpointInputs,
	ZohoBillingEndpointOutputs,
	ZohoBillingJsonValue,
	ZohoBillingOperationId,
} from './endpoints/types';
export {
	ZohoBillingEndpointInputSchemas,
	ZohoBillingEndpointOutputSchemas,
} from './endpoints/types';
