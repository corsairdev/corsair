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
	savvycalEndpointMeta as generatedEndpointMeta,
	savvycalEndpointSchemas,
	savvycalEndpointsNested,
} from './endpoints/catalog';
import type {
	SavvycalEndpointInputs,
	SavvycalEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SavvycalSchema } from './schema';
import {
	matchSavvycalTenant,
	matchSavvycalWebhook,
	savvycalWebhookSchemas,
	savvycalWebhooks,
} from './webhooks';

export type SavvycalPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A pre-issued SavvyCal Meetings personal access token. */
	key?: string;
	hooks?: InternalSavvycalPlugin['hooks'];
	webhookHooks?: InternalSavvycalPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof savvycalEndpointsNested>;
};

const webhookTenantFields = ['webhook_id'] as const;
const SAVVYCAL_TOKEN_URL = 'https://savvycal.com/oauth/token';

export const savvycalAuthConfig = {
	api_key: { account: webhookTenantFields },
	oauth_2: { account: webhookTenantFields },
} as const satisfies PluginAuthConfig;

export type SavvycalContext = CorsairPluginContext<
	typeof SavvycalSchema,
	SavvycalPluginOptions,
	undefined,
	typeof savvycalAuthConfig
>;

export type SavvycalKeyBuilderContext = KeyBuilderContext<
	SavvycalPluginOptions,
	typeof savvycalAuthConfig
>;

export type SavvycalBoundEndpoints = BindEndpoints<
	typeof savvycalEndpointsNested
>;

export type SavvycalEndpoints = {
	[Id in keyof SavvycalEndpointOutputs]: CorsairEndpoint<
		SavvycalContext,
		SavvycalEndpointInputs[Id],
		SavvycalEndpointOutputs[Id]
	>;
};

export { savvycalEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const savvycalEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof savvycalEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSavvycalPlugin<T extends SavvycalPluginOptions> = CorsairPlugin<
	'savvycal',
	typeof SavvycalSchema,
	typeof savvycalEndpointsNested,
	typeof savvycalWebhooks,
	T,
	typeof defaultAuthType,
	typeof savvycalAuthConfig
>;

export type InternalSavvycalPlugin = BaseSavvycalPlugin<SavvycalPluginOptions>;

export type ExternalSavvycalPlugin<T extends SavvycalPluginOptions> =
	BaseSavvycalPlugin<T>;

export function savvycal<const T extends SavvycalPluginOptions>(
	// Safe: every SavvycalPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SavvycalPluginOptions & T = {} as SavvycalPluginOptions & T,
): ExternalSavvycalPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'savvycal',
		schema: SavvycalSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: savvycalEndpointsNested,
		webhooks: savvycalWebhooks,
		webhookSchemas: savvycalWebhookSchemas,
		oauthConfig: {
			providerName: 'SavvyCal',
			authUrl: 'https://savvycal.com/oauth/authorize',
			tokenUrl: SAVVYCAL_TOKEN_URL,
			scopes: [],
			requiresRegisteredRedirect: true,
		},
		authConfig: savvycalAuthConfig,
		endpointMeta: savvycalEndpointMeta,
		endpointSchemas: savvycalEndpointSchemas,
		pluginWebhookMatcher: matchSavvycalWebhook,
		pluginTenantWebhookMatcher: matchSavvycalTenant,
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
		keyBuilder: async (ctx: SavvycalKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const [webhookId, secret] = await Promise.all([
					tryGetStoredKey(() => ctx.keys.get_webhook_id()),
					tryGetStoredKey(() => ctx.keys.get_webhook_signature()),
				]);
				return webhookId && secret ? JSON.stringify({ webhookId, secret }) : '';
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'savvycal',
					tokenUrl: SAVVYCAL_TOKEN_URL,
				});
			}
			if ((ctx.tenantId ?? 'default') === 'default' && options.key)
				return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('savvycal', 'api_key');
			return storedKey;
		},
	} satisfies InternalSavvycalPlugin;
}

export {
	createSavvycalOperation,
	getSavvycalInputSchema,
	getSavvycalOutputSchema,
	SAVVYCAL_OPERATION_IDS,
} from './endpoints';
export type {
	SavvycalEndpointInputs,
	SavvycalEndpointOutputs,
	SavvycalJsonValue,
	SavvycalOperationId,
} from './endpoints/types';
export {
	SavvycalEndpointInputSchemas,
	SavvycalEndpointOutputSchemas,
} from './endpoints/types';
