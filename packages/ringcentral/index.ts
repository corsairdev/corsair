import { createHash } from 'node:crypto';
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
	 * The `verificationToken` of each webhook subscription, one per line
	 * (each compared whole). Default tenant only; left out, the plugin reads
	 * the account's stored webhook_signature.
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
 * it with every token); webhooks are routed to the account by it. Core stores
 * it after an OAuth sign-in, and the plugin stores it after the first JWT
 * exchange. An `api_key` that is a bare access token has no exchange, so its
 * `owner_id` is set by hand (`extensions.get` with `~` answers it as `id`).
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
	/**
	 * Stores the JWT token's `owner_id` on the account when it is missing or
	 * names another extension, so webhooks for that account route to it
	 * without a hand-set value. The stored value is read on every call (one
	 * read, like the credential's), so an owner cleared or changed outside the
	 * plugin is put back on the next call. Best effort: a failed read or write
	 * never fails the call, and the next call tries again.
	 */
	const recordOwner = async (
		ctx: RingCentralKeyBuilderContext,
		ownerId: string,
	) => {
		if (ctx.authType !== 'api_key' || !ctx.keys) return;
		const keys = ctx.keys;
		try {
			// The accessors exist for every `api_key` account; a key manager
			// without them (a custom one) just doesn't store the owner.
			const stored = await tryGetStoredKey(
				async () => (await keys.get_owner_id?.()) ?? null,
			);
			if (stored !== ownerId && keys.set_owner_id) {
				await keys.set_owner_id(ownerId);
			}
		} catch {
			// The next call reads and writes it again.
		}
	};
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
				// Rate-limit penalties follow the tenant's sign-in, not one
				// access token, so a refreshed token still waits them out.
				(ctx as Record<string, unknown>)._ringcentralAccount =
					`oauth\n${tenant}`;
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
				const credential = { jwt, clientId, clientSecret };
				// One token per account: two accounts of a tenant have their own
				// JWTs, and alternating calls must not mint again each time. The
				// secret is part of the key, so a refresh still holding the old
				// secret can't replace a token minted after a rotation.
				const cacheKey = `${tenant}\n${createHash('sha256')
					.update(`${clientId}\n${clientSecret}\n${jwt}`)
					.digest('base64url')}`;
				// The account's rate-limit penalties outlive its token (client.ts).
				(ctx as Record<string, unknown>)._ringcentralAccount =
					`jwt\n${tenant}\n${createHash('sha256').update(`${clientId}\n${jwt}`).digest('base64url')}`;
				const token = await resolveToken(cacheKey, credential);
				if (token.ownerId) await recordOwner(ctx, token.ownerId);
				// After a 401 on a read (a session ended or a token revoked before
				// it expired), core calls this and retries once with a new token.
				(ctx as Record<string, unknown>)._refreshAuth = async () => {
					resolveToken.forget(cacheKey, token.accessToken);
					const fresh = await resolveToken(cacheKey, credential);
					// A refresh that started before the account got a new JWT must
					// not write the old JWT's owner over the new one's.
					const current = explicit
						? jwt
						: await tryGetStoredKey(() => ctx.keys?.get_api_key());
					if (fresh.ownerId && current === jwt) {
						await recordOwner(ctx, fresh.ownerId);
					}
					return fresh.accessToken;
				};
				return token.accessToken;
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
