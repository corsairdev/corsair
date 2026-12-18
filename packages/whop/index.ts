import type {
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
import { z } from 'zod';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { WhopSchema } from './schema';
import { matchAccount, matchWhop } from './webhooks';
import { webhookSchemas, webhooks } from './webhooks/catalog';

const TOKEN_URL = 'https://api.whop.com/oauth/token';
const authConfig = {
	oauth_2: { account: ['whop_account_id', 'whop_webhook_secret'] },
	managed: { account: ['whop_account_id', 'whop_webhook_secret'] },
	api_key: {
		account: ['whop_account_id', 'whop_webhook_secret', 'whop_environment'],
	},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends WhopOptions> = CorsairPlugin<
	'whop',
	typeof WhopSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;
export type WhopEnvironment = 'production' | 'sandbox';

export const endpointAuth = z.tuple([
	z.string().regex(/^[\x21-\x7e]+$/),
	z.enum(['production', 'sandbox']),
]);

export type WhopOptions = {
	environment?: WhopEnvironment;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Whop API key for the default tenant. */
	key?: string;
	accountId?: string;
	webhookSecret?: string;
	webhookHooks?: Plugin<WhopOptions>['webhookHooks'];
	hooks?: Plugin<WhopOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type WhopContext = CorsairPluginContext<
	typeof WhopSchema,
	WhopOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<WhopOptions, typeof authConfig>;
export { WhopSchema, endpointSchemas as whopEndpointSchemas };
export type {
	WhopEndpointInputs,
	WhopEndpointOutputs,
	WhopOperationId,
} from './endpoints/types';

// Core retries a refused read with the value returned by _refreshAuth.
// Preserve the same credential format on the retry and pin OAuth to production.
function productionCredential(ctx: KeyContext, token: string) {
	const auth = ctx as KeyContext & { _refreshAuth?: () => Promise<string> };
	const pack = (value: string) =>
		JSON.stringify(endpointAuth.parse([value, 'production']));
	const refresh = auth._refreshAuth;
	if (refresh) auth._refreshAuth = async () => pack(await refresh());
	return pack(token);
}

async function getKey(resolver: () => Promise<string | null | undefined>) {
	try {
		return await resolver();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}
export function whop<const T extends WhopOptions>(
	incoming: WhopOptions & T = {} as WhopOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'whop',
		schema: WhopSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		authConfig,
		endpoints,
		oauthConfig: {
			providerName: 'Whop',
			authUrl: 'https://api.whop.com/oauth/authorize',
			tokenUrl: TOKEN_URL,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: [
				'openid',
				'profile',
				'checkout_configuration:basic:read',
				'checkout_configuration:create',
				'checkout_configuration:delete',
				'payment:basic:read',
				'payment:charge',
				'payment:manage',
				'member:basic:read',
				'member:manage',
				'affiliate:update',
				'membership:resync_access',
				'plan:basic:read',
				'plan:create',
				'plan:delete',
				'plan:update',
				'access_pass:basic:read',
				'access_pass:create',
				'access_pass:delete',
				'access_pass:update',
				'promo_code:basic:read',
				'promo_code:create',
				'promo_code:delete',
				'promo_code:update',
				'shipment:basic:read',
				'shipment:create',
			],
			pkce: true,
		},
		endpointMeta,
		endpointSchemas,
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: matchWhop,
		pluginTenantWebhookMatcher: matchAccount,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([field]) => !Object.hasOwn(custom, field),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				const route =
					(await getKey(() => ctx.keys?.get_whop_account_id())) ??
					local?.accountId;
				const inline = route === local?.accountId ? local : undefined;
				const secret =
					(await getKey(() => ctx.keys?.get_whop_webhook_secret())) ??
					inline?.webhookSecret;
				return route && secret ? JSON.stringify([route, secret]) : '';
			}
			const mode = ctx.authType ?? options.authType;
			// Whop lists neither membership:create nor developer:manage_webhook in OAuth discovery.
			if (
				mode !== 'api_key' &&
				(ctx.meteredOperationId === 'memberships.invite' ||
					ctx.meteredOperationId?.startsWith('subscriptions.'))
			)
				throw new Error(
					'Whop membership invitations and webhook subscriptions require an API key.',
				);
			// Core may omit the auth type without storage. Managed always needs Hub.
			if (
				ctx.authType === 'managed' ||
				(ctx.authType === undefined && options.authType === 'managed')
			) {
				if (!ctx.keys) throw new AuthMissingError('whop', 'managed');
				return productionCredential(
					ctx,
					await resolveManagedAccessToken(ctx, 'whop'),
				);
			}
			if (
				ctx.authType === 'oauth_2' ||
				(ctx.authType === undefined && options.authType === 'oauth_2')
			) {
				// Retain the default tenant's inline key only when no grant is stored.
				const inline = local?.key;
				if (
					inline &&
					!(await getKey(() => ctx.keys?.get_access_token())) &&
					!(await getKey(() => ctx.keys?.get_refresh_token()))
				)
					return productionCredential(ctx, inline);
				if (!ctx.keys) throw new AuthMissingError('whop', 'oauth_2');
				return productionCredential(
					ctx,
					await getOAuthAccessToken(ctx, {
						plugin: 'whop',
						tokenUrl: TOKEN_URL,
						tokenAuthMethod: 'body',
						bodyFormat: 'json',
					}),
				);
			}
			const key = (await getKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!key) throw new AuthMissingError('whop', 'api_key');
			const environment =
				(await getKey(() => ctx.keys?.get_whop_environment())) ??
				options.environment ??
				'production';
			const parsed = endpointAuth.safeParse([key, environment]);
			if (!parsed.success)
				throw new Error('Invalid Whop credential or environment.');
			return JSON.stringify(parsed.data);
		},
	};
}
