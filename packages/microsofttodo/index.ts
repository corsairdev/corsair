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
	microsofttodoEndpointMeta as generatedEndpointMeta,
	microsofttodoEndpointSchemas,
	microsofttodoEndpointsNested,
} from './endpoints/catalog';
import type {
	MicrosoftTodoEndpointInputs,
	MicrosoftTodoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MicrosoftTodoSchema } from './schema';
import {
	matchMicrosoftTodoWebhook,
	matchMicrosoftTodoWebhookTenant,
	microsofttodoWebhookSchemas,
	microsofttodoWebhooks,
} from './webhooks/graph';

export type MicrosoftTodoPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Optional access token for a short-lived run. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: InternalMicrosoftTodoPlugin['webhookHooks'];
	/**
	 * Use a trusted API proxy for the default tenant.
	 */
	baseUrl?: string;
	hooks?: InternalMicrosoftTodoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof microsofttodoEndpointsNested>;
};

export const microsofttodoAuthConfig = {
	oauth_2: { account: ['subscription_id'] as const },
	managed: { account: ['subscription_id'] as const },
} as const satisfies PluginAuthConfig;

export type MicrosoftTodoContext = CorsairPluginContext<
	typeof MicrosoftTodoSchema,
	MicrosoftTodoPluginOptions,
	undefined,
	typeof microsofttodoAuthConfig
>;

export type MicrosoftTodoKeyBuilderContext = KeyBuilderContext<
	MicrosoftTodoPluginOptions,
	typeof microsofttodoAuthConfig
>;

export type MicrosoftTodoBoundEndpoints = BindEndpoints<
	typeof microsofttodoEndpointsNested
>;

export type MicrosoftTodoEndpoints = {
	[Id in keyof MicrosoftTodoEndpointOutputs]: CorsairEndpoint<
		MicrosoftTodoContext,
		MicrosoftTodoEndpointInputs[Id],
		MicrosoftTodoEndpointOutputs[Id]
	>;
};

export { microsofttodoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const microsofttodoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof microsofttodoEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';

export type BaseMicrosoftTodoPlugin<T extends MicrosoftTodoPluginOptions> =
	CorsairPlugin<
		'microsofttodo',
		typeof MicrosoftTodoSchema,
		typeof microsofttodoEndpointsNested,
		typeof microsofttodoWebhooks,
		T,
		typeof defaultAuthType,
		typeof microsofttodoAuthConfig
	>;

export type InternalMicrosoftTodoPlugin =
	BaseMicrosoftTodoPlugin<MicrosoftTodoPluginOptions>;

export type ExternalMicrosoftTodoPlugin<T extends MicrosoftTodoPluginOptions> =
	BaseMicrosoftTodoPlugin<T>;

export function microsofttodo<const T extends MicrosoftTodoPluginOptions>(
	// Safe: every MicrosoftTodoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MicrosoftTodoPluginOptions &
		T = {} as MicrosoftTodoPluginOptions & T,
): ExternalMicrosoftTodoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'microsofttodo',
		schema: MicrosoftTodoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: microsofttodoEndpointsNested,
		webhooks: microsofttodoWebhooks,
		webhookSchemas: microsofttodoWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: microsofttodoAuthConfig,
		oauthConfig: {
			providerName: 'Microsoft',
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl,
			scopes: ['offline_access', 'Tasks.ReadWrite'],
		},
		endpointMeta: microsofttodoEndpointMeta,
		endpointSchemas: microsofttodoEndpointSchemas,
		pluginWebhookMatcher: matchMicrosoftTodoWebhook,
		pluginTenantWebhookMatcher: matchMicrosoftTodoWebhookTenant,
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
		keyBuilder: async (ctx: MicrosoftTodoKeyBuilderContext, source) => {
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
				return getOAuthAccessToken(ctx, { plugin: 'microsofttodo', tokenUrl });
			}
			if (ctx.authType === 'managed' && ctx.hub) {
				const managed = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'microsofttodo',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			throw new AuthMissingError('microsofttodo', ctx.authType);
		},
	} satisfies InternalMicrosoftTodoPlugin;
}

export {
	createMicrosoftTodoOperation,
	getMicrosoftTodoInputSchema,
	getMicrosoftTodoOutputSchema,
	MICROSOFTTODO_OPERATION_IDS,
} from './endpoints';
export type {
	MicrosoftTodoEndpointInputs,
	MicrosoftTodoEndpointOutputs,
	MicrosoftTodoJsonValue,
	MicrosoftTodoOperationId,
} from './endpoints/types';
export {
	MicrosoftTodoEndpointInputSchemas,
	MicrosoftTodoEndpointOutputSchemas,
} from './endpoints/types';
