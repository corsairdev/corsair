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
import {
	AWEBER_DEFAULT_SCOPES,
	AWEBER_OAUTH_AUTHORIZE_URL,
	AWEBER_OAUTH_TOKEN_URL,
	resolveAWeberTenantLink,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	aweberEndpointSchemas,
	aweberEndpointsNested,
	aweberEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AWeberEndpointInputs,
	AWeberEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AWeberSchema } from './schema';
import {
	aweberWebhookSchemas,
	aweberWebhooksNested,
	bindAWeberWebhookKey,
	matchAWeberTenantWebhook,
	matchAWeberWebhook,
} from './webhooks';

export type AWeberPluginOptions = {
	authType?: PickAuth<'managed' | 'oauth_2'>;
	/**
	 * A ready access token for the default tenant without account storage or an explicit auth type.
	 */
	key?: string;
	/**
	 * The default tenant's webhook Verification Key, base64 as the AWeber
	 * developer account shows it (several separated by commas or new lines
	 * while one replaces another). It belongs to the AWeber app, so other tenants use the
	 * integration's `webhook_secret`.
	 */
	webhookSecret?: string;
	/**
	 * The AWeber account UUID (accounts.get `uuid`) whose webhook deliveries
	 * the default tenant takes, in place of its stored `account_uuid`. An app
	 * without a database needs it: there is nowhere to store one. A delivery
	 * for any other account is parked as unrouted (Y104).
	 */
	accountUuid?: string;
	hooks?: InternalAWeberPlugin['hooks'];
	webhookHooks?: InternalAWeberPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof aweberEndpointsNested>;
};

/**
 * OAuth 2 with your own AWeber app (`oauth_2`). The app's webhook
 * Verification Key belongs to the app, so it sits on the integration next to
 * the client id and secret. Each account stores its AWeber account UUID
 * (`account_uuid`, read after sign-in): webhook deliveries route by it.
 */
export const aweberAuthConfig = {
	oauth_2: {
		integration: ['webhook_secret'] as const,
		account: ['account_uuid'] as const,
	},
	managed: { account: ['account_uuid'] as const },
} as const satisfies PluginAuthConfig;

export type AWeberContext = CorsairPluginContext<
	typeof AWeberSchema,
	AWeberPluginOptions,
	undefined,
	typeof aweberAuthConfig
>;

export type AWeberKeyBuilderContext = KeyBuilderContext<
	AWeberPluginOptions,
	typeof aweberAuthConfig
>;

export type AWeberBoundEndpoints = BindEndpoints<typeof aweberEndpointsNested>;

export type AWeberEndpoints = {
	[Id in keyof AWeberEndpointOutputs]: CorsairEndpoint<
		AWeberContext,
		AWeberEndpointInputs[Id],
		AWeberEndpointOutputs[Id]
	>;
};

export type AWeberWebhooks = typeof aweberWebhooksNested;

export { aweberEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const aweberEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof aweberEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseAWeberPlugin<T extends AWeberPluginOptions> = CorsairPlugin<
	'aweber',
	typeof AWeberSchema,
	typeof aweberEndpointsNested,
	typeof aweberWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof aweberAuthConfig
>;

export type InternalAWeberPlugin = BaseAWeberPlugin<AWeberPluginOptions>;

export type ExternalAWeberPlugin<T extends AWeberPluginOptions> =
	BaseAWeberPlugin<T>;

export function aweber<const T extends AWeberPluginOptions>(
	// Safe: every AWeberPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AWeberPluginOptions & T = {} as AWeberPluginOptions & T,
): ExternalAWeberPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'aweber',
		schema: AWeberSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: aweberEndpointsNested,
		webhooks: aweberWebhooksNested,
		webhookSchemas: aweberWebhookSchemas,
		authConfig: aweberAuthConfig,
		oauthConfig: {
			providerName: 'AWeber',
			authUrl: AWEBER_OAUTH_AUTHORIZE_URL,
			tokenUrl: AWEBER_OAUTH_TOKEN_URL,
			// The token request sends the client id and secret as HTTP Basic auth.
			tokenAuthMethod: 'basic',
			scopes: [...AWEBER_DEFAULT_SCOPES],
		},
		endpointMeta: aweberEndpointMeta,
		endpointSchemas: aweberEndpointSchemas,
		pluginWebhookMatcher: matchAWeberWebhook,
		pluginTenantWebhookMatcher: matchAWeberTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveAWeberTenantLink,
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
		keyBuilder: async (ctx: AWeberKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// Managed connections never borrow another app's verification key or
				// client id. Hub verifies forwarded deliveries. Direct deliveries
				// need the account's own webhook signature key.
				if ((ctx.authType ?? options.authType) === 'managed') {
					const accountUuid = await ctx.keys?.get_account_uuid?.();
					return bindAWeberWebhookKey({
						secret: (await ctx.keys?.get_webhook_signature?.()) ?? '',
						...(accountUuid ? { accountUuid } : { unlinked: true }),
					});
				}
				// The Verification Key and client id belong to the AWeber app: the
				// option (default tenant) or the integration's `webhook_secret`,
				// and the integration's `client_id` for AWeber's client id check.
				const keys =
					ctx.keys && 'get_integration_credentials' in ctx.keys
						? ctx.keys
						: undefined;
				const stored = (name: 'webhook_secret' | 'client_id') =>
					keys
						? tryGetStoredKey(
								async () =>
									(await keys.get_integration_credentials())[name] ?? null,
							)
						: Promise.resolve(undefined);
				const secret =
					isDefaultTenant && options.webhookSecret
						? options.webhookSecret
						: ((await stored('webhook_secret')) ?? '');
				const clientId = await stored('client_id');
				// The account this tenant connected: a delivery for another account
				// is parked even when it reaches this tenant by `?tenantId=` (Y104).
				const accountKeys =
					ctx.keys && 'get_account_uuid' in ctx.keys ? ctx.keys : undefined;
				const accountUuid =
					isDefaultTenant && options.accountUuid
						? options.accountUuid
						: accountKeys
							? await tryGetStoredKey(async () =>
									accountKeys.get_account_uuid(),
								)
							: undefined;
				return bindAWeberWebhookKey({
					secret,
					...(clientId ? { clientId } : {}),
					// No account stored: its deliveries can't be told from another
					// account's, so they are parked (Y104).
					...(accountUuid ? { accountUuid } : { unlinked: true }),
				});
			}
			if (source !== 'endpoint') return '';
			// Preserve the key-only shorthand for an unconfigured default tenant.
			// An explicit auth type or a stored connection always uses its own token.
			if (
				isDefaultTenant &&
				!ctx.keys &&
				ctx.authType === undefined &&
				incomingOptions.authType === undefined &&
				options.key
			)
				return options.key;
			if (!ctx.keys)
				throw new AuthMissingError('aweber', ctx.authType ?? options.authType);
			if (
				ctx.authType === 'managed' ||
				(ctx.authType === undefined && options.authType === 'managed')
			) {
				return resolveManagedAccessToken(ctx, 'aweber');
			}
			// Access tokens last about 2 hours; core refreshes against AWeber's
			// token URL (`grant_type=refresh_token` with HTTP Basic client auth,
			// the parameters AWeber documents) and stores the new pair. A refresh
			// invalidates the previous access token, so the client refreshes once
			// and replays any call that gets a 401 (makeAWeberRequest, Y94).
			return getOAuthAccessToken(ctx, {
				plugin: 'aweber',
				tokenUrl: AWEBER_OAUTH_TOKEN_URL,
				tokenAuthMethod: 'basic',
			});
		},
	} satisfies InternalAWeberPlugin;
}

export {
	AWEBER_DEFAULT_SCOPES,
	AWEBER_OAUTH_AUTHORIZE_URL,
	AWEBER_OAUTH_TOKEN_URL,
	AWEBER_TENANT_LINK,
	resolveAWeberTenantLink,
} from './auth';
export {
	AWEBER_OPERATION_IDS,
	createAWeberOperation,
	getAWeberInputSchema,
	getAWeberOutputSchema,
} from './endpoints';
export type {
	AWeberEndpointInputs,
	AWeberEndpointOutputs,
	AWeberJsonValue,
	AWeberOperationId,
} from './endpoints/types';
export {
	AWeberEndpointInputSchemas,
	AWeberEndpointOutputSchemas,
} from './endpoints/types';
export type {
	AWeberWebhookBatch,
	AWeberWebhookEvent,
} from './webhooks';
export {
	AWEBER_WEBHOOK_EVENTS,
	aweberVerificationKeys,
	verifyAWeberSignature,
} from './webhooks';
