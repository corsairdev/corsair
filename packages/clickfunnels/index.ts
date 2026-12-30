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
import { workspaceSubdomain } from './client';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { ClickFunnelsSchema } from './schema';
import {
	matchClickFunnels,
	matchClickFunnelsTenant,
	webhookSchemas,
	webhooks,
} from './webhooks/events';

const account = ['subdomain', 'workspace_id'] as const;
const authConfig = {
	api_key: { account },
	oauth_2: { account },
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends ClickFunnelsOptions> = CorsairPlugin<
	'clickfunnels',
	typeof ClickFunnelsSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof authConfig
>;
type WebhookHooks = NonNullable<Plugin<ClickFunnelsOptions>['webhookHooks']>;
type AfterHooks<T> = {
	[K in keyof T]?: 'after' extends keyof NonNullable<T[K]>
		? Pick<NonNullable<T[K]>, 'after'>
		: AfterHooks<NonNullable<T[K]>>;
};
export type ClickFunnelsOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Business account API key for the default tenant. */
	key?: string;
	/** Workspace hostname prefix, such as my-workspace. */
	subdomain?: string;
	/** Optional REST OAuth scopes configured for the Platform Application. */
	scopes?: readonly string[];
	hooks?: Plugin<ClickFunnelsOptions>['hooks'];
	webhookHooks?: AfterHooks<WebhookHooks>;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type ClickFunnelsContext = CorsairPluginContext<
	typeof ClickFunnelsSchema,
	ClickFunnelsOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<ClickFunnelsOptions, typeof authConfig>;

export {
	ClickFunnelsSchema,
	endpointSchemas as clickfunnelsEndpointSchemas,
	webhookSchemas as clickfunnelsWebhookSchemas,
};
export type {
	ClickFunnelsEndpointInputs,
	ClickFunnelsEndpointOutputs,
	ClickFunnelsOperationId,
} from './endpoints/types';

const tokenUrl = 'https://accounts.myclickfunnels.com/oauth/token';

async function readStored(read: () => Promise<string | null | undefined>) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function clickfunnels<const T extends ClickFunnelsOptions>(
	options: ClickFunnelsOptions & T = {} as ClickFunnelsOptions & T,
): Plugin<T> {
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	const webhookHooks = Object.fromEntries(
		Object.entries(options.webhookHooks ?? {}).map(([group, hooks]) => [
			group,
			Object.fromEntries(
				Object.entries(hooks ?? {}).map(([action, hook]) => [
					action,
					{ after: (hook as { after?: unknown } | undefined)?.after },
				]),
			),
		]),
	) as WebhookHooks;
	return {
		id: 'clickfunnels',
		options: { ...options, authType: options.authType ?? 'api_key' },
		schema: ClickFunnelsSchema,
		authConfig,
		hooks: options.hooks,
		endpoints,
		endpointSchemas,
		endpointMeta,
		webhooks,
		webhookSchemas,
		webhookHooks,
		pluginWebhookMatcher: matchClickFunnels,
		pluginTenantWebhookMatcher: matchClickFunnelsTenant,
		oauthWebhookTenantLinkResolver: (tokens) => {
			if (typeof tokens.workspace_url !== 'string') return null;
			try {
				const url = new URL(tokens.workspace_url);
				const suffix = '.myclickfunnels.com';
				const prefix = url.hostname.slice(0, -suffix.length);
				if (
					url.protocol !== 'https:' ||
					!url.hostname.endsWith(suffix) ||
					!workspaceSubdomain.test(prefix) ||
					url.username ||
					url.password ||
					url.port ||
					url.pathname !== '/' ||
					url.search ||
					url.hash
				)
					return null;
				return { linkType: 'subdomain', externalId: prefix };
			} catch {
				return null;
			}
		},
		oauthConfig: {
			providerName: 'ClickFunnels',
			authUrl: 'https://accounts.myclickfunnels.com/oauth/authorize',
			tokenUrl,
			tokenAuthMethod: 'body',
			pkce: true,
			requiresRegisteredRedirect: true,
			scopes: [...(options.scopes ?? [])],
			authParams: {
				grant_type: 'authorization_code',
				new_installation: 'true',
			},
		},
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(custom, name),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source === 'webhook') {
				const [workspaceId, secret] = await Promise.all([
					readStored(() => ctx.keys?.get_workspace_id()),
					readStored(() => ctx.keys?.get_webhook_signature()),
				]);
				return JSON.stringify({ workspaceId, secret });
			}
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			const storedHost = await readStored(() => ctx.keys?.get_subdomain());
			const subdomain =
				storedHost || (defaultTenant ? options.subdomain : undefined);
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('clickfunnels', 'oauth_2');
				const [access, refresh] = await Promise.all([
					ctx.keys.get_access_token(),
					ctx.keys.get_refresh_token(),
				]);
				// REST Platform Application tokens can be non-expiring and have no refresh token.
				const token = refresh
					? await getOAuthAccessToken(ctx, {
							plugin: 'clickfunnels',
							tokenUrl,
							tokenAuthMethod: 'body',
						})
					: access;
				if (!token) throw new AuthMissingError('clickfunnels', 'oauth_2');
				return JSON.stringify({ token, subdomain });
			}
			const stored = await readStored(() => ctx.keys?.get_api_key());
			const token = stored || (defaultTenant ? options.key : undefined);
			if (!token) throw new AuthMissingError('clickfunnels', 'api_key');
			return JSON.stringify({ token, subdomain });
		},
	};
}
