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
import {
	OUTREACH_OAUTH_AUTH_URL,
	OUTREACH_OAUTH_SCOPES,
	OUTREACH_OAUTH_TOKEN_URL,
	tryGetStoredKey,
} from './client';
import {
	outreachEndpointMeta as generatedEndpointMeta,
	outreachEndpointSchemas,
	outreachEndpointsNested,
} from './endpoints/catalog';
import type {
	OutreachEndpointInputs,
	OutreachEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OutreachSchema } from './schema';
import {
	matchOutreachWebhook,
	outreachWebhookSchemas,
	outreachWebhooksNested,
} from './webhooks';

export type OutreachPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/**
	 * An Outreach OAuth access token, used as is for the default tenant (it lasts 2 hours). Leave
	 * it out to use the connected account's token, which the plugin refreshes.
	 */
	key?: string;
	/**
	 * The webhook signing secret for the default tenant. Other tenants store theirs as the
	 * `webhook_signature` key; `webhooks.create` and `webhooks.update` send it as the webhook's
	 * `secret`, and deliveries are checked against it.
	 */
	webhookSecret?: string;
	/**
	 * More scopes for the sign-in, added to the plugin's own list: each custom object has its own
	 * scope, and Outreach puts on a token only the scopes the authorization asked for. Copy each
	 * custom object's scope as the app's API access tab lists it; without it `customObjects.*`,
	 * `batches.deleteCustomObjects`, `batches.modifyCustomObjects` and
	 * `imports.upsertCustomObjects` are refused for that object. People who signed in before a
	 * scope was added sign in again to get it.
	 */
	extraScopes?: readonly string[];
	hooks?: InternalOutreachPlugin['hooks'];
	webhookHooks?: InternalOutreachPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof outreachEndpointsNested>;
};

/**
 * One OAuth connection per Outreach user, through an Outreach app the integration registers
 * (developers.outreach.io/api/oauth); calls send `Authorization: Bearer <access token>`.
 */
export const outreachAuthConfig = {
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type OutreachContext = CorsairPluginContext<
	typeof OutreachSchema,
	OutreachPluginOptions,
	undefined,
	typeof outreachAuthConfig
>;

export type OutreachKeyBuilderContext = KeyBuilderContext<
	OutreachPluginOptions,
	typeof outreachAuthConfig
>;

export type OutreachBoundEndpoints = BindEndpoints<
	typeof outreachEndpointsNested
>;

export type OutreachEndpoints = {
	[Id in keyof OutreachEndpointOutputs]: CorsairEndpoint<
		OutreachContext,
		OutreachEndpointInputs[Id],
		OutreachEndpointOutputs[Id]
	>;
};

export { outreachEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const outreachEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof outreachEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseOutreachPlugin<T extends OutreachPluginOptions> = CorsairPlugin<
	'outreach',
	typeof OutreachSchema,
	typeof outreachEndpointsNested,
	typeof outreachWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof outreachAuthConfig
>;

export type InternalOutreachPlugin = BaseOutreachPlugin<OutreachPluginOptions>;

export type ExternalOutreachPlugin<T extends OutreachPluginOptions> =
	BaseOutreachPlugin<T>;

export function outreach<const T extends OutreachPluginOptions>(
	// Safe: every OutreachPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: OutreachPluginOptions & T = {} as OutreachPluginOptions & T,
): ExternalOutreachPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'outreach',
		schema: OutreachSchema,
		options: options,
		hooks: options.hooks,
		endpoints: outreachEndpointsNested,
		webhooks: outreachWebhooksNested,
		webhookSchemas: outreachWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: outreachAuthConfig,
		oauthConfig: {
			providerName: 'Outreach',
			authUrl: OUTREACH_OAUTH_AUTH_URL,
			tokenUrl: OUTREACH_OAUTH_TOKEN_URL,
			// Custom objects each have their own scope, which only the integration knows.
			scopes: [
				...new Set([...OUTREACH_OAUTH_SCOPES, ...(options.extraScopes ?? [])]),
			],
			// client_id and client_secret go in the form body (developers.outreach.io/api/oauth).
			tokenAuthMethod: 'body',
			// Outreach only redirects to the URIs listed on the app's API access tab.
			requiresRegisteredRedirect: true,
		},
		endpointMeta: outreachEndpointMeta,
		endpointSchemas: outreachEndpointSchemas,
		pluginWebhookMatcher: matchOutreachWebhook,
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
		keyBuilder: async (ctx: OutreachKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// The tenant's webhook signing secret, or the option for the default tenant.
				const stored = await tryGetStoredKey(
					() => ctx.keys?.get_webhook_signature() ?? Promise.resolve(undefined),
				);
				return stored ?? (isDefaultTenant ? options.webhookSecret : '') ?? '';
			}
			if (source !== 'endpoint') return '';
			// The token option is the default tenant's; another tenant uses its own connection.
			if (isDefaultTenant && options.key) return options.key;
			if (!ctx.keys || ctx.authType !== 'oauth_2') {
				throw new AuthMissingError('outreach', 'oauth_2');
			}
			// Outreach issues a new refresh token with each access token and asks that only the
			// newest be used: core stores the new pair after each refresh and shares one refresh
			// between concurrent calls.
			return getOAuthAccessToken(ctx, {
				plugin: 'outreach',
				tokenUrl: OUTREACH_OAUTH_TOKEN_URL,
				tokenAuthMethod: 'body',
			});
		},
	} satisfies InternalOutreachPlugin;
}

export {
	OUTREACH_API_BASE,
	OUTREACH_MEDIA_TYPE,
	OUTREACH_OAUTH_AUTH_URL,
	OUTREACH_OAUTH_SCOPES,
	OUTREACH_OAUTH_TOKEN_URL,
} from './client';
export {
	createOutreachOperation,
	getOutreachInputSchema,
	getOutreachOutputSchema,
	OUTREACH_OPERATION_IDS,
} from './endpoints';
export type {
	OutreachEndpointInputs,
	OutreachEndpointOutputs,
	OutreachJsonValue,
	OutreachOperationId,
} from './endpoints/types';
export {
	OutreachEndpointInputSchemas,
	OutreachEndpointOutputSchemas,
} from './endpoints/types';
export type { OutreachWebhookEvent } from './webhooks';
export {
	matchOutreachWebhook,
	OUTREACH_WEBHOOK_EVENTS,
	OutreachWebhookEventSchema,
	outreachWebhookSchemas,
	outreachWebhooksNested,
	verifyOutreachSignature,
} from './webhooks';
