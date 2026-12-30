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
import { resolveManagedAccessToken } from 'corsair/hub';
import {
	createSentinelTokenResolver,
	MICROSOFT_AUTHORIZE_URL,
	MICROSOFT_TOKEN_URL,
	SENTINEL_SCOPES,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	microsoftsentinelEndpointMeta as generatedEndpointMeta,
	microsoftsentinelEndpointSchemas,
	microsoftsentinelEndpointsNested,
} from './endpoints/catalog';
import type {
	MicrosoftSentinelEndpointInputs,
	MicrosoftSentinelEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MicrosoftSentinelSchema } from './schema';

export type MicrosoftSentinelPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/**
	 * The default tenant's service principal (`api_key`): the Microsoft Entra
	 * directory (tenant) id, the app's client id and a client secret. Left out,
	 * the plugin reads the account's stored `directory_id`, `client_id` and
	 * `api_key` (the secret).
	 */
	directoryId?: string;
	clientId?: string;
	clientSecret?: string;
	/**
	 * The default tenant's workspace: the Azure subscription id, resource group
	 * and Log Analytics workspace name Microsoft Sentinel runs on. Left out,
	 * the plugin reads the account's stored `subscription_id`,
	 * `resource_group` and `workspace_name`; a call can always pass its own.
	 */
	subscriptionId?: string;
	resourceGroup?: string;
	workspaceName?: string;
	/** An access token for Azure Resource Manager, sent as is. Default tenant only. */
	key?: string;
	hooks?: InternalMicrosoftSentinelPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof microsoftsentinelEndpointsNested
	>;
};

/**
 * `api_key` is service principal sign-in: an app registration whose client
 * secret is the stored `api_key`, with `directory_id` and `client_id`.
 * `oauth_2` is a user's delegated sign-in to Azure Resource Manager. Both
 * store the workspace the calls go to (`subscription_id`, `resource_group`,
 * `workspace_name`). `managed` is the delegated sign-in through Corsair's
 * Microsoft app; it stores no workspace, so each call names its own.
 */
export const microsoftsentinelAuthConfig = {
	api_key: {
		account: [
			'directory_id',
			'client_id',
			'subscription_id',
			'resource_group',
			'workspace_name',
		] as const,
	},
	oauth_2: {
		account: ['subscription_id', 'resource_group', 'workspace_name'] as const,
	},
	managed: {},
} as const satisfies PluginAuthConfig;

export type MicrosoftSentinelContext = CorsairPluginContext<
	typeof MicrosoftSentinelSchema,
	MicrosoftSentinelPluginOptions,
	undefined,
	typeof microsoftsentinelAuthConfig
>;

export type MicrosoftSentinelKeyBuilderContext = KeyBuilderContext<
	MicrosoftSentinelPluginOptions,
	typeof microsoftsentinelAuthConfig
>;

export type MicrosoftSentinelBoundEndpoints = BindEndpoints<
	typeof microsoftsentinelEndpointsNested
>;

export type MicrosoftSentinelEndpoints = {
	[Id in keyof MicrosoftSentinelEndpointOutputs]: CorsairEndpoint<
		MicrosoftSentinelContext,
		MicrosoftSentinelEndpointInputs[Id],
		MicrosoftSentinelEndpointOutputs[Id]
	>;
};

export { microsoftsentinelEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const microsoftsentinelEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof microsoftsentinelEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMicrosoftSentinelPlugin<
	T extends MicrosoftSentinelPluginOptions,
> = CorsairPlugin<
	'microsoftsentinel',
	typeof MicrosoftSentinelSchema,
	typeof microsoftsentinelEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof microsoftsentinelAuthConfig
>;

export type InternalMicrosoftSentinelPlugin =
	BaseMicrosoftSentinelPlugin<MicrosoftSentinelPluginOptions>;

export type ExternalMicrosoftSentinelPlugin<
	T extends MicrosoftSentinelPluginOptions,
> = BaseMicrosoftSentinelPlugin<T>;

export function microsoftsentinel<
	const T extends MicrosoftSentinelPluginOptions,
>(
	// Safe: every MicrosoftSentinelPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MicrosoftSentinelPluginOptions &
		T = {} as MicrosoftSentinelPluginOptions & T,
): ExternalMicrosoftSentinelPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createSentinelTokenResolver();
	return {
		id: 'microsoftsentinel',
		schema: MicrosoftSentinelSchema,
		options: options,
		hooks: options.hooks,
		endpoints: microsoftsentinelEndpointsNested,
		webhooks: {},
		authConfig: microsoftsentinelAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: MICROSOFT_AUTHORIZE_URL,
			tokenUrl: MICROSOFT_TOKEN_URL,
			scopes: ['offline_access', ...SENTINEL_SCOPES],
		},
		endpointMeta: microsoftsentinelEndpointMeta,
		endpointSchemas: microsoftsentinelEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: MicrosoftSentinelKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const tenant = ctx.tenantId ?? 'default';
			const local = tenant === 'default' ? options : undefined;
			// Before `key`: a one-click account never runs as the owner of a static token.
			// Core leaves ctx.authType out when it has no account storage.
			if (
				ctx.authType === 'managed' ||
				(ctx.authType === undefined && options.authType === 'managed')
			) {
				if (!ctx.keys)
					throw new AuthMissingError('microsoftsentinel', 'managed');
				return resolveManagedAccessToken(ctx, 'microsoftsentinel');
			}
			if (local?.key) return local.key;
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'microsoftsentinel',
					tokenUrl: MICROSOFT_TOKEN_URL,
				});
			}
			const explicit =
				local?.clientSecret !== undefined ||
				local?.clientId !== undefined ||
				local?.directoryId !== undefined;
			const [clientSecret, clientId, directoryId] = explicit
				? [local?.clientSecret, local?.clientId, local?.directoryId]
				: await Promise.all([
						tryGetStoredKey(() => ctx.keys?.get_api_key()),
						tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
						tryGetStoredKey(() => ctx.keys?.get_directory_id?.()),
					]);
			if (!clientSecret || !clientId || !directoryId) {
				throw new AuthMissingError('microsoftsentinel', 'api_key');
			}
			const credential = { directoryId, clientId, clientSecret };
			// Core's one-time refresh after a 401 on a read mints a new token (Y63).
			(ctx as Record<string, unknown>)._refreshAuth = () =>
				resolveToken(tenant, credential, true);
			return resolveToken(tenant, credential);
		},
	} satisfies InternalMicrosoftSentinelPlugin;
}

export { MICROSOFT_TOKEN_URL, SENTINEL_SCOPES } from './auth';
export {
	createMicrosoftSentinelOperation,
	getMicrosoftSentinelInputSchema,
	getMicrosoftSentinelOutputSchema,
	MICROSOFTSENTINEL_OPERATION_IDS,
} from './endpoints';
export type {
	MicrosoftSentinelEndpointInputs,
	MicrosoftSentinelEndpointOutputs,
	MicrosoftSentinelJsonValue,
	MicrosoftSentinelOperationId,
} from './endpoints/types';
export {
	MicrosoftSentinelEndpointInputSchemas,
	MicrosoftSentinelEndpointOutputSchemas,
} from './endpoints/types';
