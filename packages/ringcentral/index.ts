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
	createRingCentralTokenResolver,
	RINGCENTRAL_AUTHORIZE_URL,
	RINGCENTRAL_TOKEN_URL,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	ringcentralEndpointMeta as generatedEndpointMeta,
	ringcentralEndpointSchemas,
	ringcentralEndpointsNested,
} from './endpoints/catalog';
import type {
	RingCentralEndpointInputs,
	RingCentralEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { RingCentralSchema } from './schema';
import {
	matchRingCentralTenant,
	matchRingCentralWebhook,
	ringcentralWebhookSchemas,
	ringcentralWebhooksNested,
} from './webhooks';

export type RingCentralPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/**
	 * A JWT credential from the RingCentral Developer Console (Credentials),
	 * with the client id and secret of an app that accepts the JWT flow. The
	 * plugin exchanges it for an access token, keeps the token per tenant and
	 * mints a new one before it expires. Default tenant only; left out, the
	 * plugin reads the account's stored `api_key`, `client_id` and
	 * `client_secret`.
	 */
	jwt?: string;
	clientId?: string;
	clientSecret?: string;
	/** An access token you mint yourself, sent as is. Default tenant only. */
	key?: string;
	/**
	 * The `verificationToken` of each webhook subscription, separated by
	 * spaces, commas or new lines. Default tenant only; left out, the plugin
	 * reads the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalRingCentralPlugin['hooks'];
	webhookHooks?: InternalRingCentralPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof ringcentralEndpointsNested>;
};

/**
 * `api_key` holds a JWT credential, exchanged for an access token with the
 * app's `client_id` and `client_secret` (an `api_key` stored without them is
 * an access token, sent as is). `oauth_2` is RingCentral's authorization code
 * flow. `owner_id` is the extension the token belongs to (RingCentral returns
 * it with every token); webhooks are routed to the account by it.
 */
export const ringcentralAuthConfig = {
	api_key: {
		account: ['client_id', 'client_secret', 'owner_id'] as const,
	},
	oauth_2: {
		account: ['owner_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type RingCentralContext = CorsairPluginContext<
	typeof RingCentralSchema,
	RingCentralPluginOptions,
	undefined,
	typeof ringcentralAuthConfig
>;

export type RingCentralKeyBuilderContext = KeyBuilderContext<
	RingCentralPluginOptions,
	typeof ringcentralAuthConfig
>;

export type RingCentralBoundEndpoints = BindEndpoints<
	typeof ringcentralEndpointsNested
>;

export type RingCentralEndpoints = {
	[Id in keyof RingCentralEndpointOutputs]: CorsairEndpoint<
		RingCentralContext,
		RingCentralEndpointInputs[Id],
		RingCentralEndpointOutputs[Id]
	>;
};

export { ringcentralEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const ringcentralEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof ringcentralEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseRingCentralPlugin<T extends RingCentralPluginOptions> =
	CorsairPlugin<
		'ringcentral',
		typeof RingCentralSchema,
		typeof ringcentralEndpointsNested,
		typeof ringcentralWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof ringcentralAuthConfig
	>;

export type InternalRingCentralPlugin =
	BaseRingCentralPlugin<RingCentralPluginOptions>;

export type ExternalRingCentralPlugin<T extends RingCentralPluginOptions> =
	BaseRingCentralPlugin<T>;

export function ringcentral<const T extends RingCentralPluginOptions>(
	// Safe: every RingCentralPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: RingCentralPluginOptions &
		T = {} as RingCentralPluginOptions & T,
): ExternalRingCentralPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createRingCentralTokenResolver();
	return {
		id: 'ringcentral',
		schema: RingCentralSchema,
		options: options,
		hooks: options.hooks,
		endpoints: ringcentralEndpointsNested,
		webhooks: ringcentralWebhooksNested,
		webhookSchemas: ringcentralWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: ringcentralAuthConfig,
		oauthConfig: {
			providerName: 'RingCentral',
			authUrl: RINGCENTRAL_AUTHORIZE_URL,
			tokenUrl: RINGCENTRAL_TOKEN_URL,
			// RingCentral ignores `scope`: a token gets the app's permissions.
			scopes: [],
			tokenAuthMethod: 'basic',
		},
		oauthWebhookTenantLinkResolver: (tokens) =>
			typeof tokens.owner_id === 'string' && tokens.owner_id
				? { linkType: 'owner_id', externalId: tokens.owner_id }
				: null,
		endpointMeta: ringcentralEndpointMeta,
		endpointSchemas: ringcentralEndpointSchemas,
		pluginWebhookMatcher: matchRingCentralWebhook,
		pluginTenantWebhookMatcher: matchRingCentralTenant,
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
		keyBuilder: async (ctx: RingCentralKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const tenant = ctx.tenantId ?? 'default';
			const local = tenant === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					''
				);
			}
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'ringcentral',
					tokenUrl: RINGCENTRAL_TOKEN_URL,
					tokenAuthMethod: 'basic',
				});
			}
			const explicit =
				local?.jwt !== undefined ||
				local?.clientId !== undefined ||
				local?.clientSecret !== undefined;
			const [jwt, clientId, clientSecret] = explicit
				? [local?.jwt, local?.clientId, local?.clientSecret]
				: await Promise.all([
						tryGetStoredKey(() => ctx.keys?.get_api_key()),
						tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
						tryGetStoredKey(() => ctx.keys?.get_client_secret?.()),
					]);
			if (jwt && clientId && clientSecret) {
				return resolveToken(tenant, { jwt, clientId, clientSecret });
			}
			// No credential (or a partial one in options): AuthMissingError makes
			// core ask the tenant to connect.
			if (explicit || !jwt)
				throw new AuthMissingError('ringcentral', 'api_key');
			// A stored api_key without a client id and secret is an access token.
			return jwt;
		},
	} satisfies InternalRingCentralPlugin;
}

export {
	RINGCENTRAL_AUTHORIZE_URL,
	RINGCENTRAL_JWT_GRANT,
	RINGCENTRAL_TOKEN_URL,
} from './auth';
export {
	createRingCentralOperation,
	getRingCentralInputSchema,
	getRingCentralOutputSchema,
	RINGCENTRAL_OPERATION_IDS,
} from './endpoints';
export type {
	RingCentralEndpointInputs,
	RingCentralEndpointOutputs,
	RingCentralJsonValue,
	RingCentralOperationId,
} from './endpoints/types';
export {
	RingCentralEndpointInputSchemas,
	RingCentralEndpointOutputSchemas,
} from './endpoints/types';
export {
	matchRingCentralTenant,
	matchRingCentralWebhook,
	ringcentralWebhookSecrets,
	verifyRingCentralToken,
} from './webhooks';
