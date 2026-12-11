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
	frameioEndpointSchemas,
	frameioEndpointsNested,
	frameioEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FrameioEndpointInputs,
	FrameioEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FrameioSchema } from './schema';
import {
	frameioWebhookSchemas,
	frameioWebhooks,
	matchFrameioTenant,
	matchFrameioWebhook,
} from './webhooks';

export type FrameioPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A pre-issued Adobe IMS access token for the Frame.io V4 API. */
	key?: string;
	hooks?: InternalFrameioPlugin['hooks'];
	webhookHooks?: InternalFrameioPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof frameioEndpointsNested>;
};

const webhookTenantFields = ['account_id', 'workspace_id'] as const;
const FRAMEIO_TOKEN_URL = 'https://ims-na1.adobelogin.com/ims/token/v3';

export const frameioAuthConfig = {
	api_key: { account: webhookTenantFields },
	oauth_2: { account: webhookTenantFields },
} as const satisfies PluginAuthConfig;

export type FrameioContext = CorsairPluginContext<
	typeof FrameioSchema,
	FrameioPluginOptions,
	undefined,
	typeof frameioAuthConfig
>;

export type FrameioKeyBuilderContext = KeyBuilderContext<
	FrameioPluginOptions,
	typeof frameioAuthConfig
>;

export type FrameioBoundEndpoints = BindEndpoints<
	typeof frameioEndpointsNested
>;

export type FrameioEndpoints = {
	[Id in keyof FrameioEndpointOutputs]: CorsairEndpoint<
		FrameioContext,
		FrameioEndpointInputs[Id],
		FrameioEndpointOutputs[Id]
	>;
};

export { frameioEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const frameioEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof frameioEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFrameioPlugin<T extends FrameioPluginOptions> = CorsairPlugin<
	'frameio',
	typeof FrameioSchema,
	typeof frameioEndpointsNested,
	typeof frameioWebhooks,
	T,
	typeof defaultAuthType,
	typeof frameioAuthConfig
>;

export type InternalFrameioPlugin = BaseFrameioPlugin<FrameioPluginOptions>;

export type ExternalFrameioPlugin<T extends FrameioPluginOptions> =
	BaseFrameioPlugin<T>;

export function frameio<const T extends FrameioPluginOptions>(
	// Safe: every FrameioPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FrameioPluginOptions & T = {} as FrameioPluginOptions & T,
): ExternalFrameioPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'frameio',
		schema: FrameioSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: frameioEndpointsNested,
		webhooks: frameioWebhooks,
		webhookSchemas: frameioWebhookSchemas,
		oauthConfig: {
			providerName: 'Frame.io',
			authUrl: 'https://ims-na1.adobelogin.com/ims/authorize/v2',
			tokenUrl: FRAMEIO_TOKEN_URL,
			// Adobe IMS requires comma-separated OAuth scopes for this Web App flow.
			scopes: ['offline_access,openid,email,profile,additional_info.roles'],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
		},
		authConfig: frameioAuthConfig,
		endpointMeta: frameioEndpointMeta,
		endpointSchemas: frameioEndpointSchemas,
		pluginWebhookMatcher: matchFrameioWebhook,
		pluginTenantWebhookMatcher: matchFrameioTenant,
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
		keyBuilder: async (ctx: FrameioKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [accountId, workspaceId, secret] = await Promise.all([
					tryGetStoredKey(() => ctx.keys.get_account_id()),
					tryGetStoredKey(() => ctx.keys.get_workspace_id()),
					tryGetStoredKey(() => ctx.keys.get_webhook_signature()),
				]);
				return accountId && workspaceId && secret
					? JSON.stringify({ accountId, workspaceId, secret })
					: '';
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'frameio',
					tokenUrl: FRAMEIO_TOKEN_URL,
					tokenAuthMethod: 'basic',
				});
			}
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('frameio', 'api_key');
			return storedKey;
		},
	} satisfies InternalFrameioPlugin;
}

export {
	createFrameioOperation,
	FRAMEIO_OPERATION_IDS,
	getFrameioInputSchema,
	getFrameioOutputSchema,
} from './endpoints';
export type {
	FrameioEndpointInputs,
	FrameioEndpointOutputs,
	FrameioJsonValue,
	FrameioOperationId,
} from './endpoints/types';
export {
	FrameioEndpointInputSchemas,
	FrameioEndpointOutputSchemas,
} from './endpoints/types';
