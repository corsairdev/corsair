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
import { HelloassoSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const helloassoAuthConfig = {
	api_key: {
		account: ['client_id', 'client_secret', 'environment'] as const,
	},
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type HelloassoPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** From Mon compte > Intégrations et API of the association. */
	clientId?: string;
	clientSecret?: string;
	/** production, or sandbox for keys made on helloasso-sandbox.com. */
	environment?: string;
	hooks?: HelloassoPlugin<HelloassoPluginOptions>['hooks'];
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HelloassoContext = CorsairPluginContext<
	typeof HelloassoSchema,
	HelloassoPluginOptions,
	undefined,
	typeof helloassoAuthConfig
>;
export type HelloassoBoundEndpoints = BindEndpoints<typeof endpoints>;
export type HelloassoPlugin<T extends HelloassoPluginOptions> = CorsairPlugin<
	'helloasso',
	typeof HelloassoSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof helloassoAuthConfig
>;

export { endpointSchemas as helloassoEndpointSchemas };
export {
	helloassoEndpointInputSchemas,
	helloassoEndpointOutputSchemas,
} from './endpoints/types';

const tokenUrl = 'https://api.helloasso.com/oauth2/token';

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

export function helloasso<const T extends HelloassoPluginOptions>(
	incoming: HelloassoPluginOptions & T = {} as HelloassoPluginOptions & T,
): HelloassoPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'helloasso',
		authConfig: helloassoAuthConfig,
		oauthConfig: {
			providerName: 'HelloAsso',
			authUrl: 'https://auth.helloasso.com/authorize',
			tokenUrl,
			// HelloAsso has no scopes. The rights belong to the partner key.
			scopes: [],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		schema: HelloassoSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhookHooks: protectHooks(
			options.webhookHooks,
		) as HelloassoPlugin<T>['webhookHooks'],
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
				HelloassoPluginOptions,
				typeof helloassoAuthConfig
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
					throw new AuthMissingError('helloasso', 'webhook_signature');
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
					throw new AuthMissingError('helloasso', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('helloasso', 'access_token');
					return JSON.stringify({ token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'helloasso')
						: await getOAuthAccessToken(ctx, {
								plugin: 'helloasso',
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
				clientId: await storedValue(() => ctx.keys?.get_client_id?.()),
				clientSecret: await storedValue(() => ctx.keys?.get_client_secret?.()),
				environment: await storedValue(() => ctx.keys?.get_environment?.()),
			};
			// They belong together, so the options count only when nothing is saved.
			const { clientId, clientSecret, environment } =
				fallback && !saved.clientId && !saved.clientSecret ? options : saved;
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('helloasso', 'client_id');
			if (!clientSecret || /[^!-~]/.test(clientSecret))
				throw new AuthMissingError('helloasso', 'client_secret');
			return JSON.stringify({ clientId, clientSecret, environment });
		},
	};
}
