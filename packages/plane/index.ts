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
import { PlaneSchema } from './schema';
import { server } from './server';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const planeAuthConfig = {
	oauth_2: { account: ['base_url'] as const },
	managed: { account: ['base_url'] as const },
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type PlanePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	baseUrl?: string;
	webhookSecret?: string;
	hooks?: PlanePlugin<PlanePluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PlaneContext = CorsairPluginContext<
	typeof PlaneSchema,
	PlanePluginOptions,
	undefined,
	typeof planeAuthConfig
>;
export type PlaneBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PlanePlugin<T extends PlanePluginOptions> = CorsairPlugin<
	'plane',
	typeof PlaneSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof planeAuthConfig
>;

export { endpointSchemas as planeEndpointSchemas };
export {
	planeEndpointInputSchemas,
	planeEndpointOutputSchemas,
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

export function plane<const T extends PlanePluginOptions>(
	incoming: PlanePluginOptions & T = {} as PlanePluginOptions & T,
): PlanePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	const oauthOrigin =
		options.authType === 'api_key'
			? 'https://api.plane.so'
			: server(options.baseUrl ?? 'https://api.plane.so');
	return {
		oauthConfig: {
			providerName: 'Plane',
			authUrl: oauthOrigin + '/auth/o/authorize-app/',
			tokenUrl: oauthOrigin + '/auth/o/token/',
			scopes: ['read', 'write', 'projects.work_items.worklogs:read'],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: false,
		},
		id: 'plane',
		authConfig: planeAuthConfig,
		schema: PlaneSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),
		endpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
			ctx: KeyBuilderContext<PlanePluginOptions, typeof planeAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('plane', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			if (
				ctx.authType === 'managed' ||
				ctx.authType === 'oauth_2' ||
				options.authType !== 'api_key'
			) {
				if (
					(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
					!ctx.keys ||
					ctx.authType !== options.authType
				)
					throw new AuthMissingError('plane', options.authType);
				const baseUrl =
					(await storedValue(() => ctx.keys?.get_base_url?.())) ??
					(ctx.authType === 'oauth_2' && fallback
						? options.baseUrl
						: undefined);
				if (
					!baseUrl ||
					server(baseUrl) !== oauthOrigin ||
					(ctx.authType === 'managed' && oauthOrigin !== 'https://api.plane.so')
				)
					throw new AuthMissingError('plane', 'base_url');
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('plane', 'access_token');
					return JSON.stringify({ key: token, oauth: true, baseUrl });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'plane')
						: await getOAuthAccessToken(ctx, {
								plugin: 'plane',
								tokenUrl: oauthOrigin + '/auth/o/token/',
								tokenAuthMethod: 'body',
							});
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('plane', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl : undefined);
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('plane', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
