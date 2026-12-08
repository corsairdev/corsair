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
import { getOAuthAccessToken } from 'corsair/core';
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import type { ZohoExpenseRegion } from './client';
import {
	resolveZohoExpenseRegion,
	zohoexpenseOAuthAuthUrl,
	zohoexpenseOAuthTokenUrl,
} from './client';
import {
	zohoexpenseEndpointMeta as generatedEndpointMeta,
	zohoexpenseEndpointSchemas,
	zohoexpenseEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoExpenseEndpointInputs,
	ZohoExpenseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoExpenseSchema } from './schema';
import {
	matchExpenseTenant,
	matchesExpenseWorkflow,
	workflowEvent,
	workflowPayloadSchema,
} from './webhooks';

const expenseWebhooks = { workflows: { event: workflowEvent } } as const;
const expenseWebhookSchemas = {
	'workflows.event': {
		description: 'Signed Zoho Expense workflow delivery.',
		payload: workflowPayloadSchema,
		response: workflowPayloadSchema,
	},
} as const;

export type ZohoExpensePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/**
	 * The Zoho data center the org lives in: `us` (default), `eu`, `in`, `au`,
	 * `jp`, `ca`, `cn` or `sa`. API calls and sign-in use that data center's hosts.
	 */
	region?: ZohoExpenseRegion;
	/** Optional OAuth access token for scripts and tests. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: InternalZohoExpensePlugin['webhookHooks'];
	/**
	 * Optional HTTPS proxy base URL.
	 */
	baseUrl?: string;
	hooks?: InternalZohoExpensePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohoexpenseEndpointsNested>;
};

/** A Zoho OAuth connection per account; the access token goes in `Authorization: Zoho-oauthtoken <token>`. */
export const zohoexpenseAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

/**
 * The scopes the plugin asks for: every API area it calls. Zoho takes one
 * comma-separated list.
 */
export const zohoexpenseOAuthScopes = ['ZohoExpense.fullaccess.ALL'] as const;

export type ZohoExpenseContext = CorsairPluginContext<
	typeof ZohoExpenseSchema,
	ZohoExpensePluginOptions,
	undefined,
	typeof zohoexpenseAuthConfig
>;

export type ZohoExpenseKeyBuilderContext = KeyBuilderContext<
	ZohoExpensePluginOptions,
	typeof zohoexpenseAuthConfig
>;

export type ZohoExpenseBoundEndpoints = BindEndpoints<
	typeof zohoexpenseEndpointsNested
>;

export type ZohoExpenseEndpoints = {
	[Id in keyof ZohoExpenseEndpointOutputs]: CorsairEndpoint<
		ZohoExpenseContext,
		ZohoExpenseEndpointInputs[Id],
		ZohoExpenseEndpointOutputs[Id]
	>;
};

export { zohoexpenseEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohoexpenseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohoexpenseEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoExpensePlugin<T extends ZohoExpensePluginOptions> =
	CorsairPlugin<
		'zohoexpense',
		typeof ZohoExpenseSchema,
		typeof zohoexpenseEndpointsNested,
		typeof expenseWebhooks,
		T,
		typeof defaultAuthType,
		typeof zohoexpenseAuthConfig
	>;

export type InternalZohoExpensePlugin =
	BaseZohoExpensePlugin<ZohoExpensePluginOptions>;

export type ExternalZohoExpensePlugin<T extends ZohoExpensePluginOptions> =
	BaseZohoExpensePlugin<T>;

export function zohoexpense<const T extends ZohoExpensePluginOptions>(
	// Safe: every ZohoExpensePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoExpensePluginOptions &
		T = {} as ZohoExpensePluginOptions & T,
): ExternalZohoExpensePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohoexpense',
		schema: ZohoExpenseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohoexpenseEndpointsNested,
		webhooks: expenseWebhooks,
		webhookSchemas: expenseWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zohoexpenseAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Expense',
			authUrl: zohoexpenseOAuthAuthUrl(options.region),
			tokenUrl: zohoexpenseOAuthTokenUrl(options.region),
			scopes: [zohoexpenseOAuthScopes.join(',')],
			// A refresh token comes only with offline access; consent makes Zoho send it again on a reconnect.
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohoexpenseEndpointMeta,
		endpointSchemas: zohoexpenseEndpointSchemas,
		pluginWebhookMatcher: matchesExpenseWorkflow,
		pluginTenantWebhookMatcher: matchExpenseTenant,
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
		keyBuilder: async (ctx: ZohoExpenseKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (ctx.tenantId === 'default' && options.webhookSecret)
					return options.webhookSecret;
				return (await ctx.keys.get_webhook_signature()) ?? '';
			}
			if (
				(ctx.tenantId === undefined || ctx.tenantId === 'default') &&
				options.key
			)
				return options.key;
			if (ctx.authType === 'managed') {
				if (!ctx.hub)
					throw new Error(
						'[auth-missing:zohoexpense:managed] Hub configuration is required.',
					);
				const managed = {
					plugin: 'zohoexpense',
					keys: ctx.keys,
					hub: ctx.hub,
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managed);
				await attachManagedRefreshAuth(ctx, managed);
				return result.accessToken;
			}
			// The connected account's token, refreshed at the region's accounts host.
			return getOAuthAccessToken(ctx, {
				plugin: 'zohoexpense',
				tokenUrl: zohoexpenseOAuthTokenUrl(await resolveZohoExpenseRegion(ctx)),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoExpensePlugin;
}

export type { ZohoExpenseRegion } from './client';
export {
	ZOHOEXPENSE_REGIONS,
	zohoexpenseApiBase,
	zohoexpenseOAuthTokenUrl,
} from './client';
export {
	createZohoExpenseOperation,
	getZohoExpenseInputSchema,
	getZohoExpenseOutputSchema,
	ZOHOEXPENSE_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoExpenseEndpointInputs,
	ZohoExpenseEndpointOutputs,
	ZohoExpenseJsonValue,
	ZohoExpenseOperationId,
} from './endpoints/types';
export {
	ZohoExpenseEndpointInputSchemas,
	ZohoExpenseEndpointOutputSchemas,
} from './endpoints/types';
