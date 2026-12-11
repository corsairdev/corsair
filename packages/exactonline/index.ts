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
import type { ExactOnlineSite } from './auth';
import { exactOnlineOrigin } from './auth';
import { tryGetStoredKey } from './client';
import {
	exactonlineEndpointSchemas,
	exactonlineEndpointsNested,
	exactonlineEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ExactOnlineEndpointInputs,
	ExactOnlineEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ExactOnlineSchema } from './schema';
import {
	exactOnlineTenantMatch,
	exactOnlineWebhookSchemas,
	exactOnlineWebhooks,
} from './webhooks';

export type ExactOnlinePluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** EXACTONLINE OAuth access token. */
	key?: string;
	/** Exact Online country site for this developer application. */
	site?: ExactOnlineSite;
	webhookSecret?: string;
	hooks?: InternalExactOnlinePlugin['hooks'];
	webhookHooks?: InternalExactOnlinePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof exactonlineEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const exactonlineAuthConfig = {
	oauth_2: { account: ['webhook_division'], integration: ['webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type ExactOnlineContext = CorsairPluginContext<
	typeof ExactOnlineSchema,
	ExactOnlinePluginOptions,
	undefined,
	typeof exactonlineAuthConfig
>;

export type ExactOnlineKeyBuilderContext = KeyBuilderContext<
	ExactOnlinePluginOptions,
	typeof exactonlineAuthConfig
>;

export type ExactOnlineBoundEndpoints = BindEndpoints<
	typeof exactonlineEndpointsNested
>;

export type ExactOnlineEndpoints = {
	[Id in keyof ExactOnlineEndpointOutputs]: CorsairEndpoint<
		ExactOnlineContext,
		ExactOnlineEndpointInputs[Id],
		ExactOnlineEndpointOutputs[Id]
	>;
};

export { exactonlineEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const exactonlineEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof exactonlineEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseExactOnlinePlugin<T extends ExactOnlinePluginOptions> =
	CorsairPlugin<
		'exactonline',
		typeof ExactOnlineSchema,
		typeof exactonlineEndpointsNested,
		typeof exactOnlineWebhooks,
		T,
		typeof defaultAuthType,
		typeof exactonlineAuthConfig
	>;

export type InternalExactOnlinePlugin =
	BaseExactOnlinePlugin<ExactOnlinePluginOptions>;

export type ExternalExactOnlinePlugin<T extends ExactOnlinePluginOptions> =
	BaseExactOnlinePlugin<T>;

export function exactonline<const T extends ExactOnlinePluginOptions>(
	// Safe: every ExactOnlinePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ExactOnlinePluginOptions &
		T = {} as ExactOnlinePluginOptions & T,
): ExternalExactOnlinePlugin<T> {
	const origin = exactOnlineOrigin(incomingOptions.site);
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'exactonline',
		schema: ExactOnlineSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: exactonlineEndpointsNested,
		webhooks: exactOnlineWebhooks,
		webhookSchemas: exactOnlineWebhookSchemas,
		authConfig: exactonlineAuthConfig,
		oauthConfig: {
			providerName: 'Exact Online',
			authUrl: `${origin}/api/oauth2/auth`,
			tokenUrl: `${origin}/api/oauth2/token`,
			tokenAuthMethod: 'body',
			scopes: [],
			requiresRegisteredRedirect: true,
		},
		endpointMeta: exactonlineEndpointMeta,
		endpointSchemas: exactonlineEndpointSchemas,
		pluginWebhookMatcher: (request) => exactOnlineTenantMatch(request) !== null,
		pluginTenantWebhookMatcher: exactOnlineTenantMatch,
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
		keyBuilder: async (ctx: ExactOnlineKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(
					async () =>
						(await ctx.keys?.get_integration_credentials?.())?.webhook_secret,
				);
				return (
					stored ||
					((ctx.tenantId ?? 'default') === 'default'
						? options.webhookSecret
						: undefined) ||
					''
				);
			}
			const storedToken = await tryGetStoredKey(() =>
				ctx.keys?.get_access_token?.(),
			);
			const refreshToken = await tryGetStoredKey(() =>
				ctx.keys?.get_refresh_token?.(),
			);
			if (!refreshToken) {
				if (storedToken) {
					const expiresAt = await tryGetStoredKey(() =>
						ctx.keys?.get_expires_at?.(),
					);
					if (!expiresAt || Number(expiresAt) > Date.now() / 1000)
						return storedToken;
					throw new AuthMissingError('exactonline', 'oauth_2');
				}
				const key =
					(ctx.tenantId ?? 'default') === 'default' ? options.key : undefined;
				if (key) return key;
				throw new AuthMissingError('exactonline', 'oauth_2');
			}
			return getOAuthAccessToken(ctx, {
				plugin: 'exactonline',
				tokenUrl: `${origin}/api/oauth2/token`,
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalExactOnlinePlugin;
}

export {
	createExactOnlineOperation,
	EXACTONLINE_OPERATION_IDS,
	getExactOnlineInputSchema,
	getExactOnlineOutputSchema,
} from './endpoints';
export type {
	ExactOnlineEndpointInputs,
	ExactOnlineEndpointOutputs,
	ExactOnlineJsonValue,
	ExactOnlineOperationId,
} from './endpoints/types';
export {
	ExactOnlineEndpointInputSchemas,
	ExactOnlineEndpointOutputSchemas,
} from './endpoints/types';
