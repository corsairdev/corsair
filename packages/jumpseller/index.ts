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
import { JumpsellerSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const jumpsellerAuthConfig = {
	api_key: { account: ['login'] as const },
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type JumpsellerPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Login and auth token, from Account > Preferences in the Admin Panel. */
	login?: string;
	key?: string;
	hooks?: JumpsellerPlugin<JumpsellerPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type JumpsellerContext = CorsairPluginContext<
	typeof JumpsellerSchema,
	JumpsellerPluginOptions,
	undefined,
	typeof jumpsellerAuthConfig
>;
export type JumpsellerBoundEndpoints = BindEndpoints<typeof endpoints>;
export type JumpsellerPlugin<T extends JumpsellerPluginOptions> = CorsairPlugin<
	'jumpseller',
	typeof JumpsellerSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof jumpsellerAuthConfig
>;

export { endpointSchemas as jumpsellerEndpointSchemas };
export {
	jumpsellerEndpointInputSchemas,
	jumpsellerEndpointOutputSchemas,
} from './endpoints/types';

const tokenUrl = 'https://accounts.jumpseller.com/oauth/token';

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

export function jumpseller<const T extends JumpsellerPluginOptions>(
	incoming: JumpsellerPluginOptions & T = {} as JumpsellerPluginOptions & T,
): JumpsellerPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'jumpseller',
		authConfig: jumpsellerAuthConfig,
		oauthConfig: {
			providerName: 'Jumpseller',
			authUrl: 'https://accounts.jumpseller.com/oauth/authorize',
			tokenUrl,
			// Each operation needs the read or write scope of its resource. An app with fewer scopes works for fewer operations.
			scopes: [
				'read_categories',
				'write_categories',
				'read_checkout_custom_fields',
				'write_checkout_custom_fields',
				'read_countries',
				'read_custom_fields',
				'write_custom_fields',
				'read_customer_categories',
				'write_customer_categories',
				'read_customers',
				'write_customers',
				'read_fulfillments',
				'write_fulfillments',
				'read_hooks',
				'write_hooks',
				'read_jsapps',
				'write_jsapps',
				'read_locations',
				'write_locations',
				'read_menus',
				'write_menus',
				'read_orders',
				'write_orders',
				'read_pages',
				'write_pages',
				'read_payment_methods',
				'write_payment_methods',
				'read_price_lists',
				'write_price_lists',
				'read_products',
				'write_products',
				'read_promotions',
				'write_promotions',
				'read_shipping_methods',
				'write_shipping_methods',
				'read_store',
				'read_taxes',
				'write_taxes',
			],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		schema: JumpsellerSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as JumpsellerPlugin<T>['webhookHooks'],
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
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
			ctx: KeyBuilderContext<
				JumpsellerPluginOptions,
				typeof jumpsellerAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('jumpseller', 'webhook_signature');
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
					throw new AuthMissingError('jumpseller', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('jumpseller', 'access_token');
					return JSON.stringify({ token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'jumpseller')
						: await getOAuthAccessToken(ctx, {
								plugin: 'jumpseller',
								tokenUrl,
								tokenAuthMethod: 'body',
							});
				// Core renews the token once after status 401.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const saved = {
				login: await storedValue(() => ctx.keys?.get_login?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// The two belong to one account, so the options count only when nothing is saved.
			const { login, key } =
				fallback && !saved.login && !saved.key ? options : saved;
			if (!login || /[^!-~]|:/.test(login))
				throw new AuthMissingError('jumpseller', 'login');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('jumpseller', 'api_key');
			return JSON.stringify({ login, key });
		},
	};
}
