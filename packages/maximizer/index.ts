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
	maximizerEndpointMeta as generatedEndpointMeta,
	maximizerEndpointSchemas,
	maximizerEndpointsNested,
} from './endpoints/catalog';
import type {
	MaximizerEndpointInputs,
	MaximizerEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MaximizerSchema } from './schema';
import {
	matchMaximizer,
	matchMaximizerTenant,
	maximizerWebhookSchemas,
	maximizerWebhooks,
	readWebhookSettings,
} from './webhooks';

type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};

export type MaximizerPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Generate a personal access token from your Maximizer profile or connect a registered OAuth app. */
	key?: string;
	/** OAuth permission, defaults to read-only access. */
	oauthScope?: 'data' | 'data.readonly';
	/** Default-tenant workspace ID and secret for webhook verification. */
	webhookWorkspaceId?: string;
	webhookSecret?: string;
	webhookHooks?: AfterHooks<
		NonNullable<InternalMaximizerPlugin['webhookHooks']>
	>;
	/**
	 * Override the Maximizer API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalMaximizerPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof maximizerEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const maximizerAuthConfig = {
	api_key: { account: ['workspace_id', 'webhook_secret'] as const },
	oauth_2: { account: ['workspace_id', 'webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

export type MaximizerContext = CorsairPluginContext<
	typeof MaximizerSchema,
	MaximizerPluginOptions,
	undefined,
	typeof maximizerAuthConfig
>;

export type MaximizerKeyBuilderContext = KeyBuilderContext<
	MaximizerPluginOptions,
	typeof maximizerAuthConfig
>;

export type MaximizerBoundEndpoints = BindEndpoints<
	typeof maximizerEndpointsNested
>;

export type MaximizerEndpoints = {
	[Id in keyof MaximizerEndpointOutputs]: CorsairEndpoint<
		MaximizerContext,
		MaximizerEndpointInputs[Id],
		MaximizerEndpointOutputs[Id]
	>;
};

export { maximizerEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const maximizerEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof maximizerEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMaximizerPlugin<T extends MaximizerPluginOptions> =
	CorsairPlugin<
		'maximizer',
		typeof MaximizerSchema,
		typeof maximizerEndpointsNested,
		typeof maximizerWebhooks,
		T,
		typeof defaultAuthType,
		typeof maximizerAuthConfig
	>;

export type InternalMaximizerPlugin =
	BaseMaximizerPlugin<MaximizerPluginOptions>;

export type ExternalMaximizerPlugin<T extends MaximizerPluginOptions> =
	BaseMaximizerPlugin<T>;

export function maximizer<const T extends MaximizerPluginOptions>(
	// Safe: every MaximizerPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MaximizerPluginOptions & T = {} as MaximizerPluginOptions &
		T,
): ExternalMaximizerPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'maximizer',
		schema: MaximizerSchema,
		options: options,
		hooks: options.hooks,
		endpoints: maximizerEndpointsNested,
		webhooks: maximizerWebhooks,
		// Invoke caller hooks only after the handler authenticates a delivery.
		webhookHooks: {
			leads: {
				changed: { after: options.webhookHooks?.leads?.changed?.after },
			},
			opportunities: {
				changed: { after: options.webhookHooks?.opportunities?.changed?.after },
			},
			addressBook: {
				changed: { after: options.webhookHooks?.addressBook?.changed?.after },
				exported: { after: options.webhookHooks?.addressBook?.exported?.after },
			},
		},
		webhookSchemas: maximizerWebhookSchemas,
		oauthConfig: {
			providerName: 'Maximizer',
			authUrl: 'https://auth.maximizer.com/v1/authorize',
			tokenUrl: 'https://auth.maximizer.com/v1/token',
			scopes: [options.oauthScope ?? 'data.readonly'],
			requiresRegisteredRedirect: true,
			pkce: true,
			authParams: { code_challenge_method: 'SHA256' },
		},
		authConfig: maximizerAuthConfig,
		endpointMeta: maximizerEndpointMeta,
		endpointSchemas: maximizerEndpointSchemas,
		pluginWebhookMatcher: matchMaximizer,
		pluginTenantWebhookMatcher: matchMaximizerTenant,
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
		keyBuilder: async (ctx: MaximizerKeyBuilderContext, source) => {
			if (source === 'webhook')
				return JSON.stringify(await readWebhookSettings(ctx, options));
			if (ctx.authType === 'oauth_2') {
				const { redirect_url } = await ctx.keys.get_integration_credentials();
				return getOAuthAccessToken(ctx, {
					plugin: 'maximizer',
					tokenUrl: 'https://auth.maximizer.com/v1/token',
					extraParams: redirect_url
						? { redirect_uri: redirect_url }
						: undefined,
				});
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const token =
				storedKey ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!token) throw new AuthMissingError('maximizer', 'api_key');
			return token;
		},
	} satisfies InternalMaximizerPlugin;
}

export {
	createMaximizerOperation,
	getMaximizerInputSchema,
	getMaximizerOutputSchema,
	MAXIMIZER_OPERATION_IDS,
} from './endpoints';
export type {
	MaximizerEndpointInputs,
	MaximizerEndpointOutputs,
	MaximizerJsonValue,
	MaximizerOperationId,
} from './endpoints/types';
export {
	MaximizerEndpointInputSchemas,
	MaximizerEndpointOutputSchemas,
} from './endpoints/types';
