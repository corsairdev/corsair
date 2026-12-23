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
import { OpenProjectSchema } from './schema';
import { server } from './server';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const openprojectAuthConfig = {
	oauth_2: { account: ['base_url'] as const },
	managed: { account: ['base_url'] as const },
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type OpenProjectPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	baseUrl?: string;
	webhookSecret?: string;
	hooks?: OpenProjectPlugin<OpenProjectPluginOptions>['hooks'];
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OpenProjectContext = CorsairPluginContext<
	typeof OpenProjectSchema,
	OpenProjectPluginOptions,
	undefined,
	typeof openprojectAuthConfig
>;
export type OpenProjectBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OpenProjectPlugin<T extends OpenProjectPluginOptions> =
	CorsairPlugin<
		'openproject',
		typeof OpenProjectSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'api_key',
		typeof openprojectAuthConfig
	>;

export { endpointSchemas as openprojectEndpointSchemas };
export {
	openprojectEndpointInputSchemas,
	openprojectEndpointOutputSchemas,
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

export function openproject<const T extends OpenProjectPluginOptions>(
	incoming: OpenProjectPluginOptions & T = {} as OpenProjectPluginOptions & T,
): OpenProjectPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	const oauthOrigin =
		options.authType !== 'api_key' && options.baseUrl
			? server(options.baseUrl)
			: 'https://community.openproject.org';
	return {
		oauthConfig: {
			providerName: 'OpenProject',
			authUrl: oauthOrigin + '/oauth/authorize',
			tokenUrl: oauthOrigin + '/oauth/token',
			scopes: ['api_v3'],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: false,
		},
		id: 'openproject',
		authConfig: openprojectAuthConfig,
		schema: OpenProjectSchema,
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
			ctx: KeyBuilderContext<
				OpenProjectPluginOptions,
				typeof openprojectAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('openproject', 'webhook_signature');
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
					throw new AuthMissingError('openproject', options.authType);
				const baseUrl =
					(await storedValue(() => ctx.keys?.get_base_url?.())) ??
					(ctx.authType === 'oauth_2' && fallback
						? options.baseUrl
						: undefined);
				if (!options.baseUrl || !baseUrl || server(baseUrl) !== oauthOrigin)
					throw new AuthMissingError('openproject', 'base_url');
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('openproject', 'access_token');
					return JSON.stringify({ key: token, oauth: true, baseUrl });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'openproject')
						: await getOAuthAccessToken(ctx, {
								plugin: 'openproject',
								tokenUrl: oauthOrigin + '/oauth/token',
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
				throw new AuthMissingError('openproject', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl : undefined);
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('openproject', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
