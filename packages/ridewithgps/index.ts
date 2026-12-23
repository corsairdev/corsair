import type {
	BindEndpoints,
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

import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { RideWithGPSSchema } from './schema';
import {
	match,
	matchTenant,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

const secret = { account: ['webhook_secret', 'rwgps_user_id'] as const };
export const ridewithgpsAuthConfig = {
	api_key: { account: ['auth_token', ...secret.account] },
	oauth_2: secret,
	managed: secret,
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://ridewithgps.com/oauth/token.json';
export type RideWithGPSPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	authToken?: string;
	userId?: string;
	webhookSecret?: string;
	webhookHooks?: RideWithGPSPlugin<RideWithGPSPluginOptions>['webhookHooks'];
	hooks?: RideWithGPSPlugin<RideWithGPSPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type RideWithGPSContext = CorsairPluginContext<
	typeof RideWithGPSSchema,
	RideWithGPSPluginOptions,
	undefined,
	typeof ridewithgpsAuthConfig
>;
export type RideWithGPSBoundEndpoints = BindEndpoints<typeof endpoints>;

export type RideWithGPSPlugin<T extends RideWithGPSPluginOptions> =
	CorsairPlugin<
		'ridewithgps',
		typeof RideWithGPSSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof ridewithgpsAuthConfig
	>;

export { endpointSchemas as ridewithgpsEndpointSchemas };

export function ridewithgps<const T extends RideWithGPSPluginOptions>(
	incoming: RideWithGPSPluginOptions & T = {} as RideWithGPSPluginOptions & T,
): RideWithGPSPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	// Disconnect calls keyBuilder and revokeAccount in the same turn. Retain
	// the account's credential reader only until that turn ends, never in ctx.key.
	const readers = new Map<
		string,
		() => Promise<{ client_id?: string | null; client_secret?: string | null }>
	>();
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ridewithgps',
		authConfig: ridewithgpsAuthConfig,
		oauthConfig: {
			providerName: 'Ride with GPS',
			authUrl: 'https://ridewithgps.com/oauth/authorize',
			tokenUrl,
			// The authorization flow takes no scope argument and returns the fixed user grant.
			scopes: [],

			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		async revokeAccount({ key, tenantId }, { signal }) {
			if (!key || key.startsWith('Basic ')) return 'noToken';
			const slot = JSON.stringify([tenantId, key]);
			const readCredentials = readers.get(slot);
			readers.delete(slot);
			if (!readCredentials) return 'failed';
			const { client_id, client_secret } = await readCredentials();
			if (!client_id || !client_secret) return 'failed';
			const response = await fetch(
				'https://ridewithgps.com/oauth/revoke.json',
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
						Accept: 'application/json',
					},
					body: JSON.stringify({ client_id, client_secret, token: key }),
					redirect: 'manual',
					signal,
				},
			);
			await response.body?.cancel().catch(() => undefined);
			return response.ok ? 'revoked' : 'failed';
		},
		schema: RideWithGPSSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: protect(options.webhookHooks),
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
		pluginWebhookMatcher: match,
		pluginTenantWebhookMatcher: matchTenant,
		oauthWebhookTenantLinkResolver: async (tokens) =>
			typeof tokens.user_id === 'number' || typeof tokens.user_id === 'string'
				? { linkType: 'rwgps_user_id', externalId: String(tokens.user_id) }
				: null,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				RideWithGPSPluginOptions,
				typeof ridewithgpsAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			async function stored(
				get: () => Promise<string | null | undefined> | undefined,
			) {
				try {
					return await get();
				} catch (e) {
					if (!(e instanceof Error && /no dek found/i.test(e.message))) throw e;
				}
			}
			if (source === 'webhook') {
				const user =
					(await stored(() => ctx.keys?.get_rwgps_user_id?.())) ??
					(fallback ? options.userId : undefined);
				const signingKey =
					ctx.authType === 'managed'
						? undefined
						: ((await stored(() => ctx.keys?.get_webhook_secret?.())) ??
							(fallback ? options.webhookSecret : undefined));
				return JSON.stringify({ user, signingKey });
			}
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('ridewithgps', 'managed');
				return resolveManagedAccessToken(ctx, 'ridewithgps');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('ridewithgps', 'oauth_2');
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'ridewithgps',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
				const keys = ctx.keys;
				const slot = JSON.stringify([ctx.tenantId, token]);
				const readCredentials = () => keys.get_integration_credentials();
				readers.set(slot, readCredentials);
				setTimeout(() => {
					if (readers.get(slot) === readCredentials) readers.delete(slot);
				}, 0);
				return token;
			}
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('ridewithgps', 'api_key');
			const token =
				(await stored(() => ctx.keys?.get_auth_token?.())) ??
				(fallback ? options.authToken : undefined);
			if (!token || /[^!-~]/.test(token) || key.includes(':'))
				throw new AuthMissingError('ridewithgps', 'auth_token');
			return 'Basic ' + Buffer.from(key + ':' + token).toString('base64');
		},
	};
}
export {
	ridewithgpsEndpointInputSchemas,
	ridewithgpsEndpointOutputSchemas,
} from './endpoints/types';

export { processRideWithGPSBatch } from './webhooks';
