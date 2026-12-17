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
	RevokeAccountContext,
} from 'corsair/core';
import { AuthMissingError, getHeader, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import type { HighLevelAuthOptions } from './auth';
import { highlevelAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	highlevelEndpointMeta as generatedEndpointMeta,
	highlevelEndpointSchemas,
	highlevelEndpointsNested,
} from './endpoints/catalog';
import type {
	HighLevelEndpointInputs,
	HighLevelEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HighLevelSchema } from './schema';
import { uninstallHighLevelApp } from './uninstall';
import {
	highLevelOAuthTenant,
	highLevelWebhookSchemas,
	highLevelWebhooks,
	matchHighLevelTenant,
} from './webhooks';

const tokenUrl = 'https://services.leadconnectorhq.com/oauth/token';
const scopes = [
	'adPublishing.readonly',
	'adPublishing.write',
	'affiliate-manager.readonly',
	'agent-studio.readonly',
	'agent-studio.write',
	'associations.readonly',
	'associations.write',
	'associations/relation.readonly',
	'associations/relation.write',
	'blogs/author.readonly',
	'blogs/category.readonly',
	'blogs/check-slug.readonly',
	'blogs/list.readonly',
	'blogs/post-update.write',
	'blogs/post.write',
	'blogs/posts.readonly',
	'brand-boards/design-kit.readonly',
	'brand-boards/design-kit.write',
	'businesses.readonly',
	'businesses.write',
	'calendars.readonly',
	'calendars.write',
	'calendars/events.readonly',
	'calendars/events.write',
	'calendars/groups.readonly',
	'calendars/groups.write',
	'calendars/resources.readonly',
	'calendars/resources.write',
	'campaigns.readonly',
	'companies.readonly',
	'contacts.readonly',
	'contacts.write',
	'conversation-ai.readonly',
	'conversation-ai.write',
	'conversations.readonly',
	'conversations.write',
	'conversations/livechat.write',
	'conversations/message.readonly',
	'conversations/message.write',
	'custom-menu-link.readonly',
	'custom-menu-link.write',
	'emails/builder.readonly',
	'emails/builder.write',
	'emails/schedule.readonly',
	'forms.readonly',
	'forms.write',
	'funnels/redirect.readonly',
	'funnels/redirect.write',
	'invoices.readonly',
	'invoices.write',
	'invoices/estimate.readonly',
	'invoices/estimate.write',
	'invoices/schedule.readonly',
	'invoices/schedule.write',
	'invoices/template.readonly',
	'invoices/template.write',
	'knowledge-bases.readonly',
	'knowledge-bases.write',
	'links.readonly',
	'links.write',
	'locations.readonly',
	'locations.write',
	'locations/customFields.readonly',
	'locations/customFields.write',
	'locations/customValues.readonly',
	'locations/customValues.write',
	'locations/tags.readonly',
	'locations/tags.write',
	'locations/tasks.readonly',
	'locations/templates.readonly',
	'medias.readonly',
	'medias.write',
	'numberpools.read',
	'objects/record.readonly',
	'objects/record.write',
	'objects/schema.readonly',
	'objects/schema.write',
	'opportunities.readonly',
	'opportunities.write',
	'payments/coupons.readonly',
	'payments/coupons.write',
	'payments/orders.collectPayment',
	'payments/orders.readonly',
	'payments/orders.write',
	'payments/subscriptions.readonly',
	'payments/transactions.readonly',
	'phonenumbers.read',
	'phonenumbers.write',
	'products.readonly',
	'products.write',
	'products/collection.readonly',
	'products/collection.write',
	'products/prices.readonly',
	'products/prices.write',
	'socialplanner/account.readonly',
	'socialplanner/account.write',
	'socialplanner/category.readonly',
	'socialplanner/csv.readonly',
	'socialplanner/csv.write',
	'socialplanner/post.readonly',
	'socialplanner/post.write',
	'socialplanner/tag.readonly',
	'surveys.readonly',
	'users.readonly',
	'users.write',
	'voice-ai-agent-goals.readonly',
	'voice-ai-agent-goals.write',
	'voice-ai-agents.write',
	'voice-ai-dashboard.readonly',
	'workflows.readonly',
];

/**
 * Scopes only an agency (Company) token can use: HighLevel's API specs list
 * Agency-Access alone for every route that needs them. A sub-account install
 * can't be granted them, so the managed app leaves them out.
 */
export const HIGHLEVEL_AGENCY_ONLY_SCOPES: readonly string[] = [
	'companies.readonly',
	'custom-menu-link.readonly',
	'custom-menu-link.write',
	'locations.write',
];

/**
 * Every default scope a sub-account (Location) token can use. HighLevel
 * refuses a scope that isn't enabled on the app, so Corsair's app enables
 * all of these.
 */
export const HIGHLEVEL_SUB_ACCOUNT_SCOPES: readonly string[] = scopes.filter(
	(scope) => !HIGHLEVEL_AGENCY_ONLY_SCOPES.includes(scope),
);

/**
 * Let an agency install open its sub-accounts: GET /oauth/installedLocations
 * and POST /oauth/locationToken (location-token.ts). An agency user installing
 * an app whose target is Sub-Account gets an agency (Company) token, which
 * HighLevel refuses on every sub-account route.
 */
export const HIGHLEVEL_AGENCY_EXCHANGE_SCOPES: readonly string[] = [
	'oauth.readonly',
	'oauth.write',
];

/**
 * The scopes Corsair's managed HighLevel app requests (Hub's catalog keeps
 * the same list). Not the default for an app of your own: HighLevel refuses a
 * scope the app hasn't enabled, and the oauth ones are opt-in there.
 */
export const HIGHLEVEL_MANAGED_SCOPES: readonly string[] = [
	...HIGHLEVEL_SUB_ACCOUNT_SCOPES,
	...HIGHLEVEL_AGENCY_EXCHANGE_SCOPES,
];

export type HighLevelPluginOptions = HighLevelAuthOptions & {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Override the defaults to match the scopes enabled on your Marketplace app. */
	oauthScopes?: string[];
	/** HighLevel Private Integration Token or a temporary OAuth access token. */
	key?: string;
	hooks?: InternalHighLevelPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof highlevelEndpointsNested>;
};

/**
 * One API key per connected account. The API uses services.leadconnectorhq.com so the account stores it
 * beside the key (auth.ts reads it).
 */
export const highlevelAuthConfig = {
	api_key: { account: highlevelAccountFields },
	oauth_2: { account: ['location_id', 'company_id'] as const },
	managed: { account: ['location_id', 'company_id'] as const },
} as const satisfies PluginAuthConfig;

export type HighLevelContext = CorsairPluginContext<
	typeof HighLevelSchema,
	HighLevelPluginOptions,
	undefined,
	typeof highlevelAuthConfig
>;

export type HighLevelKeyBuilderContext = KeyBuilderContext<
	HighLevelPluginOptions,
	typeof highlevelAuthConfig
>;

export type HighLevelBoundEndpoints = BindEndpoints<
	typeof highlevelEndpointsNested
>;

export type HighLevelEndpoints = {
	[Id in keyof HighLevelEndpointOutputs]: CorsairEndpoint<
		HighLevelContext,
		HighLevelEndpointInputs[Id],
		HighLevelEndpointOutputs[Id]
	>;
};

export { highlevelEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const highlevelEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof highlevelEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHighLevelPlugin<T extends HighLevelPluginOptions> =
	CorsairPlugin<
		'highlevel',
		typeof HighLevelSchema,
		typeof highlevelEndpointsNested,
		typeof highLevelWebhooks,
		T,
		typeof defaultAuthType,
		typeof highlevelAuthConfig
	>;

export type InternalHighLevelPlugin =
	BaseHighLevelPlugin<HighLevelPluginOptions>;

export type ExternalHighLevelPlugin<T extends HighLevelPluginOptions> =
	BaseHighLevelPlugin<T>;

export function highlevel<const T extends HighLevelPluginOptions>(
	// Safe: every HighLevelPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HighLevelPluginOptions & T = {} as HighLevelPluginOptions &
		T,
): ExternalHighLevelPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'highlevel',
		schema: HighLevelSchema,
		options: options,
		hooks: options.hooks,
		endpoints: highlevelEndpointsNested,
		webhooks: highLevelWebhooks,
		webhookSchemas: highLevelWebhookSchemas,
		oauthConfig: {
			providerName: 'HighLevel',
			authUrl: 'https://marketplace.gohighlevel.com/v2/oauth/chooselocation',
			tokenUrl,
			requiresRegisteredRedirect: true,
			scopes: options.oauthScopes ?? scopes,
		},
		authConfig: highlevelAuthConfig,
		endpointMeta: highlevelEndpointMeta,
		endpointSchemas: highlevelEndpointSchemas,
		pluginWebhookMatcher: (request) =>
			Boolean(getHeader(request.headers, 'x-ghl-signature')),
		pluginTenantWebhookMatcher: matchHighLevelTenant,
		oauthWebhookTenantLinkResolver: highLevelOAuthTenant,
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
		keyBuilder: async (ctx: HighLevelKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Corsair's app through Hub, for a sub-account (Location) install. A
			// key in the options never stands in for a managed account's token.
			if (ctx.authType === 'managed') {
				if (!ctx.keys) throw new AuthMissingError('highlevel', 'managed');
				return resolveManagedAccessToken(ctx, 'highlevel');
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'highlevel',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('highlevel', 'api_key');
			return storedKey;
		},
		// Disconnect with revoke: true uninstalls the app from the account's
		// agency or sub-account (Marketplace review requires it). `ctx.key` is
		// the keyBuilder's, so a managed or OAuth token is fresh. A Private
		// Integration Token is no app install: nothing to end.
		revokeAccount: async (ctx: RevokeAccountContext, { signal }) =>
			uninstallHighLevelApp(ctx.key, signal),
	} satisfies InternalHighLevelPlugin;
}

export {
	createHighLevelOperation,
	getHighLevelInputSchema,
	getHighLevelOutputSchema,
	HIGHLEVEL_OPERATION_IDS,
} from './endpoints';
export type {
	HighLevelEndpointInputs,
	HighLevelEndpointOutputs,
	HighLevelJsonValue,
	HighLevelOperationId,
} from './endpoints/types';
export {
	HighLevelEndpointInputSchemas,
	HighLevelEndpointOutputSchemas,
} from './endpoints/types';
export type { HighLevelUninstallResult } from './uninstall';
export { uninstallHighLevelApp } from './uninstall';
