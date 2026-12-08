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
	microsoftentraidEndpointMeta as generatedEndpointMeta,
	microsoftentraidEndpointSchemas,
	microsoftentraidEndpointsNested,
} from './endpoints/catalog';
import type {
	MicrosoftEntraIdEndpointInputs,
	MicrosoftEntraIdEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MicrosoftEntraIdSchema } from './schema';
import {
	matchMicrosoftEntraIdWebhook,
	matchMicrosoftEntraIdWebhookTenant,
	microsoftentraidWebhookSchemas,
	microsoftentraidWebhooks,
} from './webhooks/graph';

export type MicrosoftEntraIdPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Optional access token for a short-lived run. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: InternalMicrosoftEntraIdPlugin['webhookHooks'];
	/**
	 * Use a trusted API proxy for the default tenant.
	 */
	baseUrl?: string;
	hooks?: InternalMicrosoftEntraIdPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof microsoftentraidEndpointsNested>;
};

export const microsoftentraidAuthConfig = {
	oauth_2: { account: ['subscription_id'] as const },
	managed: { account: ['subscription_id'] as const },
} as const satisfies PluginAuthConfig;

export type MicrosoftEntraIdContext = CorsairPluginContext<
	typeof MicrosoftEntraIdSchema,
	MicrosoftEntraIdPluginOptions,
	undefined,
	typeof microsoftentraidAuthConfig
>;

export type MicrosoftEntraIdKeyBuilderContext = KeyBuilderContext<
	MicrosoftEntraIdPluginOptions,
	typeof microsoftentraidAuthConfig
>;

export type MicrosoftEntraIdBoundEndpoints = BindEndpoints<
	typeof microsoftentraidEndpointsNested
>;

export type MicrosoftEntraIdEndpoints = {
	[Id in keyof MicrosoftEntraIdEndpointOutputs]: CorsairEndpoint<
		MicrosoftEntraIdContext,
		MicrosoftEntraIdEndpointInputs[Id],
		MicrosoftEntraIdEndpointOutputs[Id]
	>;
};

export { microsoftentraidEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const microsoftentraidEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof microsoftentraidEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';

export type BaseMicrosoftEntraIdPlugin<
	T extends MicrosoftEntraIdPluginOptions,
> = CorsairPlugin<
	'microsoftentraid',
	typeof MicrosoftEntraIdSchema,
	typeof microsoftentraidEndpointsNested,
	typeof microsoftentraidWebhooks,
	T,
	typeof defaultAuthType,
	typeof microsoftentraidAuthConfig
>;

export type InternalMicrosoftEntraIdPlugin =
	BaseMicrosoftEntraIdPlugin<MicrosoftEntraIdPluginOptions>;

export type ExternalMicrosoftEntraIdPlugin<
	T extends MicrosoftEntraIdPluginOptions,
> = BaseMicrosoftEntraIdPlugin<T>;

export function microsoftentraid<const T extends MicrosoftEntraIdPluginOptions>(
	// Safe: every MicrosoftEntraIdPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MicrosoftEntraIdPluginOptions &
		T = {} as MicrosoftEntraIdPluginOptions & T,
): ExternalMicrosoftEntraIdPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'microsoftentraid',
		schema: MicrosoftEntraIdSchema,
		options: options,
		hooks: options.hooks,
		endpoints: microsoftentraidEndpointsNested,
		webhooks: microsoftentraidWebhooks,
		webhookSchemas: microsoftentraidWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: microsoftentraidAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl,
			scopes: [
				'offline_access',
				'User.ReadWrite.All',
				'Group.ReadWrite.All',
				'Application.ReadWrite.All',
				'RoleManagement.ReadWrite.Directory',
				'Policy.Read.All',
				'Policy.ReadWrite.ConditionalAccess',
			],
		},
		endpointMeta: microsoftentraidEndpointMeta,
		endpointSchemas: microsoftentraidEndpointSchemas,
		pluginWebhookMatcher: matchMicrosoftEntraIdWebhook,
		pluginTenantWebhookMatcher: matchMicrosoftEntraIdWebhookTenant,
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
		keyBuilder: async (ctx: MicrosoftEntraIdKeyBuilderContext, source) => {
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
					plugin: 'microsoftentraid',
					tokenUrl,
				});
			}
			if (ctx.authType === 'managed' && ctx.hub) {
				const managed = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'microsoftentraid',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			throw new AuthMissingError('microsoftentraid', ctx.authType);
		},
	} satisfies InternalMicrosoftEntraIdPlugin;
}

export {
	createMicrosoftEntraIdOperation,
	getMicrosoftEntraIdInputSchema,
	getMicrosoftEntraIdOutputSchema,
	MICROSOFTENTRAID_OPERATION_IDS,
} from './endpoints';
export type {
	MicrosoftEntraIdEndpointInputs,
	MicrosoftEntraIdEndpointOutputs,
	MicrosoftEntraIdJsonValue,
	MicrosoftEntraIdOperationId,
} from './endpoints/types';
export {
	MicrosoftEntraIdEndpointInputSchemas,
	MicrosoftEntraIdEndpointOutputSchemas,
} from './endpoints/types';
