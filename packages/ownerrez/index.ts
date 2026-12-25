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
import { OwnerRezSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	matchTenant,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const ownerrezAuthConfig = {
	api_key: { account: ['email'] as const },
	// The user behind a sign-in, by which the events of the app find their account.
	oauth_2: {
		account: ['ownerrez_user_id'] as const,
		integration: ['webhook_secret'] as const,
	},
	managed: { account: ['ownerrez_user_id'] as const },
} as const satisfies PluginAuthConfig;

export type OwnerRezPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Personal access token, with the email of the account it belongs to. */
	key?: string;
	email?: string;
	/** The password you entered for the webhook of your OAuth app. */
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	hooks?: OwnerRezPlugin<OwnerRezPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OwnerRezContext = CorsairPluginContext<
	typeof OwnerRezSchema,
	OwnerRezPluginOptions,
	undefined,
	typeof ownerrezAuthConfig
>;
export type OwnerRezBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OwnerRezPlugin<T extends OwnerRezPluginOptions> = CorsairPlugin<
	'ownerrez',
	typeof OwnerRezSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof ownerrezAuthConfig
>;

export { endpointSchemas as ownerrezEndpointSchemas };
export {
	ownerrezEndpointInputSchemas,
	ownerrezEndpointOutputSchemas,
} from './endpoints/types';

const tokenUrl = 'https://api.ownerrez.com/oauth/access_token';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function ownerrez<const T extends OwnerRezPluginOptions>(
	incoming: OwnerRezPluginOptions & T = {} as OwnerRezPluginOptions & T,
): OwnerRezPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'ownerrez',
		authConfig: ownerrezAuthConfig,
		oauthConfig: {
			providerName: 'OwnerRez',
			authUrl: 'https://app.ownerrez.com/oauth/authorize',
			tokenUrl,
			// read would allow only the operations that change nothing.
			scopes: ['full'],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		schema: OwnerRezSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as OwnerRezPlugin<T>['webhookHooks'],
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		pluginTenantWebhookMatcher: matchTenant,
		oauthWebhookTenantLinkResolver: async ({ user_id }) =>
			typeof user_id === 'number' || typeof user_id === 'string'
				? { linkType: 'ownerrez_user_id', externalId: String(user_id) }
				: null,
		webhookContract,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
			ctx: KeyBuilderContext<OwnerRezPluginOptions, typeof ownerrezAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const { keys } = ctx;
				const shared = async () =>
					keys &&
					'get_ownerrez_user_id' in keys &&
					'get_integration_credentials' in keys &&
					// Every account of the app has this password, so it counts only where the user is known.
					(await keys.get_ownerrez_user_id())
						? (await keys.get_integration_credentials()).webhook_secret
						: undefined;
				const secret =
					(await storedValue(() => keys?.get_webhook_signature?.())) ??
					(await storedValue(shared)) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('ownerrez', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (
				options.authType !== 'api_key' ||
				ctx.authType === 'managed' ||
				ctx.authType === 'oauth_2'
			) {
				if (
					(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
					ctx.authType !== options.authType ||
					!ctx.keys
				)
					throw new AuthMissingError('ownerrez', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('ownerrez', 'access_token');
					return JSON.stringify({ token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'ownerrez')
						: await getOAuthAccessToken(ctx, {
								plugin: 'ownerrez',
								tokenUrl,
								tokenAuthMethod: 'basic',
							});
				// Core renews the token once after status 401.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const saved = {
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
				email: await storedValue(() => ctx.keys?.get_email?.()),
			};
			// The two belong together, so the options count only when nothing is saved.
			const { key, email } =
				fallback && !saved.key && !saved.email ? options : saved;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('ownerrez', 'api_key');
			if (!email || /[^!-~]|:/.test(email))
				throw new AuthMissingError('ownerrez', 'email');
			return JSON.stringify({ key, email });
		},
	};
}
