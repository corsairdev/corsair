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
import { TawktoSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const tawktoAuthConfig = {
	api_key: { account: [] as const },
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type TawktoPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** REST API key from your tawk.to profile. */
	key?: string;
	/** Secret key of the webhook, for signature checks. */
	webhookSecret?: string;
	hooks?: TawktoPlugin<TawktoPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type TawktoContext = CorsairPluginContext<
	typeof TawktoSchema,
	TawktoPluginOptions,
	undefined,
	typeof tawktoAuthConfig
>;
export type TawktoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type TawktoPlugin<T extends TawktoPluginOptions> = CorsairPlugin<
	'tawkto',
	typeof TawktoSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof tawktoAuthConfig
>;

export { endpointSchemas as tawktoEndpointSchemas };
export {
	tawktoEndpointInputSchemas,
	tawktoEndpointOutputSchemas,
} from './endpoints/types';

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

const tokenUrl = 'https://oauth.tawk.to/oauth2/token';

export function tawkto<const T extends TawktoPluginOptions>(
	incoming: TawktoPluginOptions & T = {} as TawktoPluginOptions & T,
): TawktoPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'tawkto',
		authConfig: tawktoAuthConfig,
		oauthConfig: {
			providerName: 'tawk.to',
			authUrl: 'https://oauth.tawk.to/oauth2/auth',
			tokenUrl,
			scopes: [
				'chat_history_read',
				'contact_attribute_manage',
				'contact_attribute_read',
				'contact_organization_manage',
				'contact_organization_read',
				'contact_person_manage',
				'contact_person_read',
				'files_upload',
				'knowledgebase_manage',
				'knowledgebase_read',
				'knowledgebase_settings_manage',
				'members_manage',
				'members_read',
				'metrics_read',
				'property_manage',
				'property_read',
				'tabs_manage',
				'tabs_read',
				'tickets_read',
				'webhooks_manage',
				'webhooks_read',
				'widgets_manage',
				'widgets_read',
				'offline_access',
			],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: false,
		},

		schema: TawktoSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(options.webhookHooks),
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
			ctx: KeyBuilderContext<TawktoPluginOptions, typeof tawktoAuthConfig>,
			source,
		) => {
			// Options belong to the default connection only, never to another account.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('tawkto', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (
				ctx.authType === 'oauth_2' ||
				ctx.authType === 'managed' ||
				options.authType !== 'api_key'
			) {
				// A sign-in never falls back to a key from the options.
				if (
					(ctx.authType !== 'oauth_2' && ctx.authType !== 'managed') ||
					!ctx.keys ||
					ctx.authType !== options.authType
				)
					throw new AuthMissingError('tawkto', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('tawkto', 'access_token');
					return JSON.stringify({ token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'tawkto')
						: await getOAuthAccessToken(ctx, {
								plugin: 'tawkto',
								tokenUrl,
								tokenAuthMethod: 'basic',
							});
				// After a 401 core renews the token and uses the result as the new key.
				const retry = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = retry._refreshAuth;
				if (renew) retry._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('tawkto', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
