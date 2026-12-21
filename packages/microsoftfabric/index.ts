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
	createFabricTokenResolver,
	FABRIC_ADMIN_SCOPE,
	FABRIC_SCOPES,
	MICROSOFT_AUTHORIZE_URL,
	MICROSOFT_TOKEN_URL,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	microsoftfabricEndpointMeta as generatedEndpointMeta,
	microsoftfabricEndpointSchemas,
	microsoftfabricEndpointsNested,
} from './endpoints/catalog';
import type {
	MicrosoftFabricEndpointInputs,
	MicrosoftFabricEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MicrosoftFabricSchema } from './schema';

export type MicrosoftFabricPluginOptions = {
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
	/** An access token for the Fabric API, sent as is. Default tenant only. */
	key?: string;
	/**
	 * Delegated sign-in also asks for Tenant.ReadWrite.All, for the admin
	 * operations. It needs a Fabric administrator's consent, so a tenant
	 * without it can't sign in at all: off by default.
	 */
	adminScopes?: boolean;
	hooks?: InternalMicrosoftFabricPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof microsoftfabricEndpointsNested>;
};

/**
 * `api_key` is service principal sign-in: an app registration whose client
 * secret is the stored `api_key`, with `directory_id` and `client_id`.
 * `oauth_2` is a user's delegated sign-in with Fabric's delegated scopes, and
 * `managed` is the same sign-in through Corsair's Microsoft app.
 */
export const microsoftfabricAuthConfig = {
	api_key: {
		account: ['directory_id', 'client_id'] as const,
	},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type MicrosoftFabricContext = CorsairPluginContext<
	typeof MicrosoftFabricSchema,
	MicrosoftFabricPluginOptions,
	undefined,
	typeof microsoftfabricAuthConfig
>;

export type MicrosoftFabricKeyBuilderContext = KeyBuilderContext<
	MicrosoftFabricPluginOptions,
	typeof microsoftfabricAuthConfig
>;

export type MicrosoftFabricBoundEndpoints = BindEndpoints<
	typeof microsoftfabricEndpointsNested
>;

export type MicrosoftFabricEndpoints = {
	[Id in keyof MicrosoftFabricEndpointOutputs]: CorsairEndpoint<
		MicrosoftFabricContext,
		MicrosoftFabricEndpointInputs[Id],
		MicrosoftFabricEndpointOutputs[Id]
	>;
};

export { microsoftfabricEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const microsoftfabricEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof microsoftfabricEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMicrosoftFabricPlugin<T extends MicrosoftFabricPluginOptions> =
	CorsairPlugin<
		'microsoftfabric',
		typeof MicrosoftFabricSchema,
		typeof microsoftfabricEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof microsoftfabricAuthConfig
	>;

export type InternalMicrosoftFabricPlugin =
	BaseMicrosoftFabricPlugin<MicrosoftFabricPluginOptions>;

export type ExternalMicrosoftFabricPlugin<
	T extends MicrosoftFabricPluginOptions,
> = BaseMicrosoftFabricPlugin<T>;

export function microsoftfabric<const T extends MicrosoftFabricPluginOptions>(
	// Safe: every MicrosoftFabricPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MicrosoftFabricPluginOptions &
		T = {} as MicrosoftFabricPluginOptions & T,
): ExternalMicrosoftFabricPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createFabricTokenResolver();
	return {
		id: 'microsoftfabric',
		schema: MicrosoftFabricSchema,
		options: options,
		hooks: options.hooks,
		endpoints: microsoftfabricEndpointsNested,
		webhooks: {},
		authConfig: microsoftfabricAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: MICROSOFT_AUTHORIZE_URL,
			tokenUrl: MICROSOFT_TOKEN_URL,
			scopes: [
				'offline_access',
				...FABRIC_SCOPES,
				...(options.adminScopes ? [FABRIC_ADMIN_SCOPE] : []),
			],
		},
		endpointMeta: microsoftfabricEndpointMeta,
		endpointSchemas: microsoftfabricEndpointSchemas,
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
		keyBuilder: async (ctx: MicrosoftFabricKeyBuilderContext, source) => {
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
				if (!ctx.keys) throw new AuthMissingError('microsoftfabric', 'managed');
				return resolveManagedAccessToken(ctx, 'microsoftfabric');
			}
			if (local?.key) return local.key;
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'microsoftfabric',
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
				throw new AuthMissingError('microsoftfabric', 'api_key');
			}
			const credential = { directoryId, clientId, clientSecret };
			// Core's one-time refresh after a 401 on a read mints a new token (Y63).
			(ctx as Record<string, unknown>)._refreshAuth = () =>
				resolveToken(tenant, credential, true);
			return resolveToken(tenant, credential);
		},
	} satisfies InternalMicrosoftFabricPlugin;
}

export {
	FABRIC_ADMIN_SCOPE,
	FABRIC_SCOPES,
	MICROSOFT_TOKEN_URL,
} from './auth';
export {
	createMicrosoftFabricOperation,
	getMicrosoftFabricInputSchema,
	getMicrosoftFabricOutputSchema,
	MICROSOFTFABRIC_OPERATION_IDS,
} from './endpoints';
export type {
	MicrosoftFabricEndpointInputs,
	MicrosoftFabricEndpointOutputs,
	MicrosoftFabricJsonValue,
	MicrosoftFabricOperationId,
} from './endpoints/types';
export {
	MicrosoftFabricEndpointInputSchemas,
	MicrosoftFabricEndpointOutputSchemas,
} from './endpoints/types';
