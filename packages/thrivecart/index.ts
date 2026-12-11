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
	thrivecartEndpointMeta as generatedEndpointMeta,
	thrivecartEndpointSchemas,
	thrivecartEndpointsNested,
} from './endpoints/catalog';
import type {
	ThrivecartEndpointInputs,
	ThrivecartEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ThrivecartSchema } from './schema';
import {
	matchThrivecart,
	matchThrivecartTenant,
	thrivecartWebhookSchemas,
	thrivecartWebhooks,
} from './webhooks';

type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};

export type ThrivecartPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Create an API token from Account Settings → API & webhooks. */
	key?: string;
	/** API order mode, defaulting to live. */
	mode?: 'live' | 'test';
	/** Account subdomain and secret word for default-tenant webhook deliveries. */
	webhookAccount?: string;
	webhookSecret?: string;
	webhookHooks?: AfterHooks<
		NonNullable<InternalThrivecartPlugin['webhookHooks']>
	>;
	/**
	 * Override the ThriveCart API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalThrivecartPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof thrivecartEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const thrivecartAuthConfig = {
	api_key: { account: ['account_slug', 'webhook_secret'] as const },
	oauth_2: { account: ['account_slug', 'webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

export type ThrivecartContext = CorsairPluginContext<
	typeof ThrivecartSchema,
	ThrivecartPluginOptions,
	undefined,
	typeof thrivecartAuthConfig
>;

export type ThrivecartKeyBuilderContext = KeyBuilderContext<
	ThrivecartPluginOptions,
	typeof thrivecartAuthConfig
>;

export type ThrivecartBoundEndpoints = BindEndpoints<
	typeof thrivecartEndpointsNested
>;

export type ThrivecartEndpoints = {
	[Id in keyof ThrivecartEndpointOutputs]: CorsairEndpoint<
		ThrivecartContext,
		ThrivecartEndpointInputs[Id],
		ThrivecartEndpointOutputs[Id]
	>;
};

export { thrivecartEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const thrivecartEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof thrivecartEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseThrivecartPlugin<T extends ThrivecartPluginOptions> =
	CorsairPlugin<
		'thrivecart',
		typeof ThrivecartSchema,
		typeof thrivecartEndpointsNested,
		typeof thrivecartWebhooks,
		T,
		typeof defaultAuthType,
		typeof thrivecartAuthConfig
	>;

export type InternalThrivecartPlugin =
	BaseThrivecartPlugin<ThrivecartPluginOptions>;

export type ExternalThrivecartPlugin<T extends ThrivecartPluginOptions> =
	BaseThrivecartPlugin<T>;

export function thrivecart<const T extends ThrivecartPluginOptions>(
	// Safe: every ThrivecartPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ThrivecartPluginOptions & T = {} as ThrivecartPluginOptions &
		T,
): ExternalThrivecartPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'thrivecart',
		schema: ThrivecartSchema,
		options: options,
		hooks: options.hooks,
		endpoints: thrivecartEndpointsNested,
		webhooks: thrivecartWebhooks,
		// The handler verifies the account and secret before caller hooks run.
		webhookHooks: {
			orders: {
				changed: { after: options.webhookHooks?.orders?.changed?.after },
			},
			subscriptions: {
				changed: { after: options.webhookHooks?.subscriptions?.changed?.after },
			},
			carts: {
				abandoned: { after: options.webhookHooks?.carts?.abandoned?.after },
			},
			affiliates: {
				changed: { after: options.webhookHooks?.affiliates?.changed?.after },
			},
		},
		webhookSchemas: thrivecartWebhookSchemas,
		oauthConfig: {
			providerName: 'ThriveCart',
			authUrl: 'https://thrivecart.com/authorization/new',
			tokenUrl: 'https://thrivecart.com/authorization/token',
			scopes: [],
			requiresRegisteredRedirect: true,
		},
		authConfig: thrivecartAuthConfig,
		endpointMeta: thrivecartEndpointMeta,
		endpointSchemas: thrivecartEndpointSchemas,
		pluginWebhookMatcher: matchThrivecart,
		pluginTenantWebhookMatcher: matchThrivecartTenant,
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
		keyBuilder: async (ctx: ThrivecartKeyBuilderContext, source) => {
			const isDefault = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const account = await tryGetStoredKey(() =>
					ctx.keys?.get_account_slug(),
				);
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_secret(),
				);
				const defaultScope = isDefault ? options.webhookAccount : undefined;
				const defaultSecret =
					isDefault && (!account || !defaultScope || account === defaultScope)
						? options.webhookSecret
						: undefined;
				return JSON.stringify({
					account: account || defaultScope,
					secret: secret || defaultSecret,
				});
			}
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'thrivecart',
					tokenUrl: 'https://thrivecart.com/authorization/token',
				});
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const token = storedKey || (isDefault ? options.key : undefined);
			if (!token) throw new AuthMissingError('thrivecart', 'api_key');
			return token;
		},
	} satisfies InternalThrivecartPlugin;
}

export {
	createThrivecartOperation,
	getThrivecartInputSchema,
	getThrivecartOutputSchema,
	THRIVECART_OPERATION_IDS,
} from './endpoints';
export type {
	ThrivecartEndpointInputs,
	ThrivecartEndpointOutputs,
	ThrivecartJsonValue,
	ThrivecartOperationId,
} from './endpoints/types';
export {
	ThrivecartEndpointInputSchemas,
	ThrivecartEndpointOutputSchemas,
} from './endpoints/types';

export { parseThrivecartWebhookForm } from './webhooks';
