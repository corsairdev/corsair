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
import { ClozeSchema } from './schema';
export const clozeAuthConfig = {
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;
export type ClozePluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed' | 'api_key'>;
	key?: string;
	hooks?: ClozePlugin<ClozePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type ClozeContext = CorsairPluginContext<
	typeof ClozeSchema,
	ClozePluginOptions,
	undefined,
	typeof clozeAuthConfig
>;
export type ClozeBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ClozePlugin<T extends ClozePluginOptions> = CorsairPlugin<
	'cloze',
	typeof ClozeSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof clozeAuthConfig
>;
export { endpointSchemas as clozeEndpointSchemas };
export {
	clozeEndpointInputSchemas,
	clozeEndpointOutputSchemas,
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
export function cloze<const T extends ClozePluginOptions>(
	// Options are optional even when a narrower literal type is inferred.
	incoming: ClozePluginOptions & T = {} as ClozePluginOptions & T,
): ClozePlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cloze',
		authConfig: clozeAuthConfig,
		oauthConfig: {
			providerName: 'Cloze',
			authUrl: 'https://www.cloze.com/oauth/authorize',
			tokenUrl: 'https://www.cloze.com/oauth/token',
			scopes: [
				'basic',
				'read_relation',
				'change_relation',
				'delete_relation',
				'change_content',
				'read_content',
				'read_unredacted',
				'analytics',
				'submit_form',
			],
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		schema: ClozeSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: () => false,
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
			ctx: KeyBuilderContext<ClozePluginOptions, typeof clozeAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			if (
				ctx.authType === 'oauth_2' ||
				options.authType === 'oauth_2' ||
				ctx.authType === 'managed' ||
				options.authType === 'managed'
			) {
				// A sign-in never falls back to a key from the options.
				if (
					(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
					!ctx.keys ||
					ctx.authType !== options.authType
				)
					throw new AuthMissingError('cloze', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('cloze', 'access_token');
					return JSON.stringify({ token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'cloze')
						: await getOAuthAccessToken(ctx, {
								plugin: 'cloze',
								tokenUrl: 'https://www.cloze.com/oauth/token',
								tokenAuthMethod: 'basic',
							});
				// The 401 retry replaces ctx.key with the refreshed token, so it is packed the same way.
				const target = ctx as { _refreshAuth?: () => Promise<string> };
				const renew = target._refreshAuth;
				if (renew) target._refreshAuth = async () => pack(await renew());
				return pack(token);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('cloze', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
