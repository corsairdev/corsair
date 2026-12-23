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
import { tryGetStoredKey } from './client';
import {
	hevyEndpointMeta as generatedEndpointMeta,
	hevyEndpointSchemas,
	hevyEndpointsNested,
} from './endpoints/catalog';
import type {
	HevyEndpointInputs,
	HevyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HevySchema } from './schema';
import { resolveHevyTenantLink } from './tenant-link';
import {
	hevyWebhookSchemas,
	hevyWebhooks,
	matchHevyTenantWebhook,
	matchHevyWebhook,
} from './webhooks';

export const HEVY_AUTH_URL = 'https://hevy.com/oauth/authorize';
export const HEVY_TOKEN_URL = 'https://hevy.com/api/token';

export type HevyPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Generate a personal key on the Hevy Developers API key page with Hevy Pro. */
	key?: string;
	/**
	 * The Authorization value set on the default tenant's personal webhook
	 * (`api_key` only: app webhooks are signed with the OAuth client secret).
	 */
	webhookSecret?: string;
	webhookHooks?: InternalHevyPlugin['webhookHooks'];
	/**
	 * Override the Hevy API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalHevyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof hevyEndpointsNested>;
};

/**
 * A personal key (`api_key`, needs Hevy Pro), your own Hevy OAuth app
 * (`oauth_2`), or Corsair's (`managed`), where Hub holds the app, refreshes the
 * tokens and checks each webhook. OAuth accounts store their Hevy user id
 * (`hevy_user_id`) at sign-in: app webhooks route by it.
 */
export const hevyAuthConfig = {
	api_key: { account: ['api_origin', 'webhook_secret'] as const },
	oauth_2: { account: ['hevy_user_id'] as const },
	managed: { account: ['hevy_user_id'] as const },
} as const satisfies PluginAuthConfig;

export type HevyContext = CorsairPluginContext<
	typeof HevySchema,
	HevyPluginOptions,
	undefined,
	typeof hevyAuthConfig
>;

export type HevyKeyBuilderContext = KeyBuilderContext<
	HevyPluginOptions,
	typeof hevyAuthConfig
>;

export type HevyBoundEndpoints = BindEndpoints<typeof hevyEndpointsNested>;

export type HevyEndpoints = {
	[Id in keyof HevyEndpointOutputs]: CorsairEndpoint<
		HevyContext,
		HevyEndpointInputs[Id],
		HevyEndpointOutputs[Id]
	>;
};

export { hevyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const hevyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof hevyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHevyPlugin<T extends HevyPluginOptions> = CorsairPlugin<
	'hevy',
	typeof HevySchema,
	typeof hevyEndpointsNested,
	typeof hevyWebhooks,
	T,
	typeof defaultAuthType,
	typeof hevyAuthConfig
>;

export type InternalHevyPlugin = BaseHevyPlugin<HevyPluginOptions>;

export type ExternalHevyPlugin<T extends HevyPluginOptions> = BaseHevyPlugin<T>;

export function hevy<const T extends HevyPluginOptions>(
	// Safe: every HevyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HevyPluginOptions & T = {} as HevyPluginOptions & T,
): ExternalHevyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'hevy',
		schema: HevySchema,
		options: options,
		hooks: options.hooks,
		endpoints: hevyEndpointsNested,
		webhooks: hevyWebhooks,
		webhookHooks: options.webhookHooks,
		webhookSchemas: hevyWebhookSchemas,
		authConfig: hevyAuthConfig,
		oauthConfig: {
			providerName: 'Hevy',
			authUrl: HEVY_AUTH_URL,
			tokenUrl: HEVY_TOKEN_URL,
			// Hevy fixes an app's scopes when the app is created, and its
			// authorize URL takes no scope parameter.
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		endpointMeta: hevyEndpointMeta,
		endpointSchemas: hevyEndpointSchemas,
		pluginWebhookMatcher: matchHevyWebhook,
		pluginTenantWebhookMatcher: matchHevyTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveHevyTenantLink,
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
		keyBuilder: async (ctx: HevyKeyBuilderContext, source) => {
			// Core leaves ctx.authType unset without a database, so the option
			// decides: an OAuth setup never falls back to a personal key.
			if (options.authType === 'managed') {
				// Only Hub holds the app's secret, so nothing here can check a
				// managed event Hub didn't.
				if (source === 'webhook') return '';
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('hevy', 'managed');
				return resolveManagedAccessToken(ctx, 'hevy');
			}
			if (options.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('hevy', 'oauth_2');
				const { keys } = ctx;
				if (source === 'webhook') {
					// Hevy signs app webhooks with the client secret.
					const secret = await tryGetStoredKey(
						async () =>
							(await keys.get_integration_credentials()).client_secret,
					);
					return secret ?? '';
				}
				return getOAuthAccessToken(ctx, {
					plugin: 'hevy',
					tokenUrl: HEVY_TOKEN_URL,
					tokenAuthMethod: 'body',
				});
			}
			const defaultScope = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const stored =
					ctx.authType === 'oauth_2' || ctx.authType === 'managed'
						? undefined
						: await tryGetStoredKey(() => ctx.keys?.get_webhook_secret?.());
				return (
					stored || (defaultScope ? options.webhookSecret : undefined) || ''
				);
			}
			const stored =
				ctx.authType === 'oauth_2' || ctx.authType === 'managed'
					? undefined
					: await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				stored?.trim() || (defaultScope ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('hevy', 'api_key');
			return key;
		},
	} satisfies InternalHevyPlugin;
}

export {
	createHevyOperation,
	getHevyInputSchema,
	getHevyOutputSchema,
	HEVY_OPERATION_IDS,
} from './endpoints';
export type {
	HevyEndpointInputs,
	HevyEndpointOutputs,
	HevyJsonValue,
	HevyOperationId,
} from './endpoints/types';
export {
	HevyEndpointInputSchemas,
	HevyEndpointOutputSchemas,
} from './endpoints/types';
