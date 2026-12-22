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
import { connection, storedValue } from './client';
import {
	gitbookEndpointMeta,
	gitbookEndpointSchemas,
	gitbookEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { GitBookSchema } from './schema';
import { matches, schemas, tenant, webhooks } from './webhooks';

export const gitbookAuthConfig = {
	oauth_2: { account: ['hook_secret', 'installation_id'] as const },
	api_key: { account: ['hook_secret', 'installation_id'] as const },
} as const satisfies PluginAuthConfig;

export type GitBookPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	webhookHooks?: GitBookPlugin<GitBookPluginOptions>['webhookHooks'];
	hooks?: GitBookPlugin<GitBookPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof gitbookEndpoints>;
};

export type GitBookContext = CorsairPluginContext<
	typeof GitBookSchema,
	GitBookPluginOptions,
	undefined,
	typeof gitbookAuthConfig
>;
export type GitBookBoundEndpoints = BindEndpoints<typeof gitbookEndpoints>;

export type GitBookPlugin<T extends GitBookPluginOptions> = CorsairPlugin<
	'gitbook',
	typeof GitBookSchema,
	typeof gitbookEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof gitbookAuthConfig
>;

export { gitbookEndpointSchemas };

export function gitbook<const T extends GitBookPluginOptions>(
	incoming: GitBookPluginOptions & T = {} as GitBookPluginOptions & T,
): GitBookPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'gitbook',
		authConfig: gitbookAuthConfig,
		oauthConfig: {
			providerName: 'gitbook',
			authUrl: 'https://oauth.gitbook.com/authorize',
			tokenUrl: 'https://oauth.gitbook.com/token',
			scopes: [
				'user:read',
				'organization:read',
				'space:read',
				'space:write',
				'site:read',
			],
			pkce: true,
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body' as const,
		},
		schema: GitBookSchema,
		options,
		hooks: options.hooks,
		endpoints: gitbookEndpoints,
		webhooks,
		webhookSchemas: schemas,
		pluginTenantWebhookMatcher: tenant,
		webhookHooks: options.webhookHooks,
		endpointMeta: gitbookEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof gitbookEndpoints
		>,
		endpointSchemas: gitbookEndpointSchemas,
		pluginWebhookMatcher: matches,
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
			ctx: KeyBuilderContext<GitBookPluginOptions, typeof gitbookAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') {
				const secret = await storedValue(() => ctx.keys?.get_hook_secret?.());
				const installation = await storedValue(() =>
					ctx.keys?.get_installation_id?.(),
				);
				if (!secret || !installation || /[\r\n]/.test(installation))
					throw new AuthMissingError('gitbook', ctx.authType);
				return installation + '\n' + secret;
			}
			if (options.authType === 'oauth_2' && ctx.authType !== 'oauth_2')
				throw new AuthMissingError('gitbook', 'oauth_2');
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('gitbook', 'oauth_2');

				const key = await getOAuthAccessToken(ctx, {
					plugin: 'gitbook',
					tokenUrl: 'https://oauth.gitbook.com/token',
					tokenAuthMethod: 'body',
				});
				return key;
			}
			const [key] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
			]);
			const useDefaults =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				!key;
			const parsed = connection.safeParse(useDefaults ? options : { key });
			if (!parsed.success) throw new AuthMissingError('gitbook', 'api_key');
			return parsed.data.key;
		},
	};
}
export {
	gitbookEndpointInputSchemas,
	gitbookEndpointOutputSchemas,
} from './endpoints/types';
