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
import type { ZohoFormsRegion } from './client';
import {
	resolveZohoFormsRegion,
	zohoformsOAuthAuthUrl,
	zohoformsOAuthTokenUrl,
} from './client';
import {
	zohoformsEndpointMeta as generatedEndpointMeta,
	zohoformsEndpointSchemas,
	zohoformsEndpointsNested,
} from './endpoints/catalog';
import type {
	ZohoFormsEndpointInputs,
	ZohoFormsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZohoFormsSchema } from './schema';
import {
	matchesFormsSubmission,
	matchFormsTenant,
	submissionSchema,
	submitted,
} from './webhooks';

const formsWebhooks = { records: { submitted } } as const;
const formsWebhookSchemas = {
	'records.submitted': {
		description: 'Zoho Forms webhook delivery for a submitted form record.',
		payload: submissionSchema,
		response: submissionSchema,
	},
} as const;

export type ZohoFormsPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/**
	 * The Zoho data center the org lives in: `us` (default), `eu`, `in`, `au`,
	 * `jp`, `ca`, `cn` or `sa`. API calls and sign-in use that data center's hosts.
	 */
	region?: ZohoFormsRegion;
	/** Optional OAuth access token for scripts and tests. */
	key?: string;
	webhookSecret?: string;
	webhookHooks?: InternalZohoFormsPlugin['webhookHooks'];
	/**
	 * Optional HTTPS proxy base URL.
	 */
	baseUrl?: string;
	hooks?: InternalZohoFormsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zohoformsEndpointsNested>;
};

/** A Zoho OAuth connection per account; the access token goes in `Authorization: Zoho-oauthtoken <token>`. */
export const zohoformsAuthConfig = {
	oauth_2: { account: ['api_domain', 'webhook_signature'] as const },
	managed: { account: ['api_domain', 'webhook_signature'] as const },
} as const satisfies PluginAuthConfig;

/**
 * The scopes the plugin asks for: every API area it calls. Zoho takes one
 * comma-separated list.
 */
export const zohoformsOAuthScopes = [
	'ZohoFiles.files.READ',
	'ZohoFiles.files.WRITE',
	'ZohoForms.api.files.CREATE',
	'ZohoForms.api.files.READ',
	'ZohoForms.api.forms.READ',
	'ZohoForms.api.records.CREATE',
	'ZohoForms.api.records.READ',
] as const;

export type ZohoFormsContext = CorsairPluginContext<
	typeof ZohoFormsSchema,
	ZohoFormsPluginOptions,
	undefined,
	typeof zohoformsAuthConfig
>;

export type ZohoFormsKeyBuilderContext = KeyBuilderContext<
	ZohoFormsPluginOptions,
	typeof zohoformsAuthConfig
>;

export type ZohoFormsBoundEndpoints = BindEndpoints<
	typeof zohoformsEndpointsNested
>;

export type ZohoFormsEndpoints = {
	[Id in keyof ZohoFormsEndpointOutputs]: CorsairEndpoint<
		ZohoFormsContext,
		ZohoFormsEndpointInputs[Id],
		ZohoFormsEndpointOutputs[Id]
	>;
};

export { zohoformsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zohoformsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zohoformsEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseZohoFormsPlugin<T extends ZohoFormsPluginOptions> =
	CorsairPlugin<
		'zohoforms',
		typeof ZohoFormsSchema,
		typeof zohoformsEndpointsNested,
		typeof formsWebhooks,
		T,
		typeof defaultAuthType,
		typeof zohoformsAuthConfig
	>;

export type InternalZohoFormsPlugin =
	BaseZohoFormsPlugin<ZohoFormsPluginOptions>;

export type ExternalZohoFormsPlugin<T extends ZohoFormsPluginOptions> =
	BaseZohoFormsPlugin<T>;

export function zohoforms<const T extends ZohoFormsPluginOptions>(
	// Safe: every ZohoFormsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZohoFormsPluginOptions & T = {} as ZohoFormsPluginOptions &
		T,
): ExternalZohoFormsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zohoforms',
		schema: ZohoFormsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zohoformsEndpointsNested,
		webhooks: formsWebhooks,
		webhookSchemas: formsWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zohoformsAuthConfig,
		oauthConfig: {
			providerName: 'Zoho Forms',
			authUrl: zohoformsOAuthAuthUrl(options.region),
			tokenUrl: zohoformsOAuthTokenUrl(options.region),
			scopes: [zohoformsOAuthScopes.join(',')],
			// A refresh token comes only with offline access; consent makes Zoho send it again on a reconnect.
			authParams: { access_type: 'offline', prompt: 'consent' },
			tokenAuthMethod: 'body',
		},
		endpointMeta: zohoformsEndpointMeta,
		endpointSchemas: zohoformsEndpointSchemas,
		pluginWebhookMatcher: matchesFormsSubmission,
		pluginTenantWebhookMatcher: matchFormsTenant,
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
		keyBuilder: async (ctx: ZohoFormsKeyBuilderContext, source) => {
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
						'[auth-missing:zohoforms:managed] Hub configuration is required.',
					);
				const managed = {
					plugin: 'zohoforms',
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
				plugin: 'zohoforms',
				tokenUrl: zohoformsOAuthTokenUrl(await resolveZohoFormsRegion(ctx)),
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalZohoFormsPlugin;
}

export type { ZohoFormsRegion } from './client';
export {
	ZOHOFORMS_REGIONS,
	zohoformsApiBase,
	zohoformsOAuthTokenUrl,
} from './client';
export {
	createZohoFormsOperation,
	getZohoFormsInputSchema,
	getZohoFormsOutputSchema,
	ZOHOFORMS_OPERATION_IDS,
} from './endpoints';
export type {
	ZohoFormsEndpointInputs,
	ZohoFormsEndpointOutputs,
	ZohoFormsJsonValue,
	ZohoFormsOperationId,
} from './endpoints/types';
export {
	ZohoFormsEndpointInputSchemas,
	ZohoFormsEndpointOutputSchemas,
} from './endpoints/types';
