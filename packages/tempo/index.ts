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
import { regionSchema, storedKey, TEMPO_TOKEN_URL } from './client';
import {
	tempoEndpointMeta as generatedEndpointMeta,
	tempoEndpointSchemas,
	tempoEndpointsNested,
} from './endpoints/catalog';
import type {
	TempoEndpointInputs,
	TempoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TempoSchema } from './schema';
import {
	matchTempoTenant,
	matchTempoWebhook,
	tempoWebhookSchemas,
	tempoWebhooks,
} from './webhooks';

export type TempoPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Tempo private API integration token for the default tenant. */
	key?: string;
	/** Region for the default tenant; use the universal host when in doubt. */
	region?: 'global' | 'us' | 'eu';
	/** Atlassian Cloud site where the configured OAuth application was registered. */
	jiraUrl?: string;
	/** Tempo-Tenant-ID used to route a local default connection. */
	webhookTenantId?: string;
	/** The signing secret for a single local default subscription. */
	webhookSecret?: string;
	webhookHooks?: InternalTempoPlugin['webhookHooks'];
	hooks?: InternalTempoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tempoEndpointsNested>;
};

export const tempoAuthConfig = {
	api_key: {
		account: ['region', 'webhook_tenant_id'] as const,
	},
	oauth_2: {
		account: ['region', 'webhook_tenant_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type TempoContext = CorsairPluginContext<
	typeof TempoSchema,
	TempoPluginOptions,
	undefined,
	typeof tempoAuthConfig
>;

export type TempoKeyBuilderContext = KeyBuilderContext<
	TempoPluginOptions,
	typeof tempoAuthConfig
>;

export type TempoBoundEndpoints = BindEndpoints<typeof tempoEndpointsNested>;

export type TempoEndpoints = {
	[Id in keyof TempoEndpointOutputs]: CorsairEndpoint<
		TempoContext,
		TempoEndpointInputs[Id],
		TempoEndpointOutputs[Id]
	>;
};

export { tempoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const tempoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof tempoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTempoPlugin<T extends TempoPluginOptions> = CorsairPlugin<
	'tempo',
	typeof TempoSchema,
	typeof tempoEndpointsNested,
	typeof tempoWebhooks,
	T,
	typeof defaultAuthType,
	typeof tempoAuthConfig
>;

export type InternalTempoPlugin = BaseTempoPlugin<TempoPluginOptions>;

export type ExternalTempoPlugin<T extends TempoPluginOptions> =
	BaseTempoPlugin<T>;

export function tempo<const T extends TempoPluginOptions>(
	// Safe: every TempoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TempoPluginOptions & T = {} as TempoPluginOptions & T,
): ExternalTempoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (
		options.jiraUrl &&
		!/^https:\/\/[a-z0-9][a-z0-9-]*\.atlassian\.net\/?$/i.test(options.jiraUrl)
	)
		throw new Error(
			'Tempo jiraUrl must be the HTTPS origin of your Atlassian Cloud site',
		);
	return {
		id: 'tempo',
		schema: TempoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: tempoEndpointsNested,
		webhooks: tempoWebhooks,
		webhookSchemas: tempoWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: tempoAuthConfig,
		endpointMeta: tempoEndpointMeta,
		endpointSchemas: tempoEndpointSchemas,
		pluginWebhookMatcher: matchTempoWebhook,
		pluginTenantWebhookMatcher: matchTempoTenant,
		oauthConfig: options.jiraUrl
			? {
					providerName: 'Tempo Timesheets',
					authUrl: 'https://api.tempo.io/oauth/authorize/redirect',
					tokenUrl: TEMPO_TOKEN_URL,
					revokeUrl: 'https://api.tempo.io/oauth/revoke_token/',
					scopes: ['read', 'write'],
					requiresRegisteredRedirect: true,
					tokenAuthMethod: 'body',
					authParams: { jira_url: options.jiraUrl },
				}
			: undefined,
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
		keyBuilder: async (ctx: TempoKeyBuilderContext, source) => {
			const local = ctx.tenantId === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					(await storedKey(() => ctx.keys?.get_webhook_signature())) ??
					local?.webhookSecret ??
					''
				);
			}
			const region = regionSchema.parse(
				(await storedKey(() => ctx.keys?.get_region())) ??
					local?.region ??
					'global',
			);
			const bind = (token: string) => JSON.stringify([region, token]);
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('tempo', 'oauth_2');
				const { redirect_url: redirectUri } =
					await ctx.keys.get_integration_credentials();
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'tempo',
					tokenUrl: TEMPO_TOKEN_URL,
					tokenAuthMethod: 'body',
					extraParams: redirectUri ? { redirect_uri: redirectUri } : undefined,
				});
				const mutable = ctx as TempoKeyBuilderContext & {
					_refreshAuth?: () => Promise<string>;
				};
				const refresh = mutable._refreshAuth;
				if (refresh) mutable._refreshAuth = async () => bind(await refresh());
				return bind(token);
			}
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('tempo', 'api_key');
			return bind(token.trim());
		},
	} satisfies InternalTempoPlugin;
}

export {
	createTempoOperation,
	getTempoInputSchema,
	getTempoOutputSchema,
	TEMPO_OPERATION_IDS,
} from './endpoints';
export type {
	TempoEndpointInputs,
	TempoEndpointOutputs,
	TempoJsonValue,
	TempoOperationId,
} from './endpoints/types';
export {
	TempoEndpointInputSchemas,
	TempoEndpointOutputSchemas,
} from './endpoints/types';

export { tempoSubscriptionChallenge } from './webhooks';
