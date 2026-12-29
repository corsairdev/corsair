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
import { apiHost } from './client';
import {
	pcloudEndpointMeta,
	pcloudEndpointSchemas,
	pcloudEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PCloudSchema } from './schema';

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (!(error instanceof Error && /no dek found/i.test(error.message)))
			throw error;
	}
}

export const pcloudAuthConfig = {
	api_key: { account: ['hostname'] },
	oauth_2: { account: ['hostname'] },
	managed: { account: ['hostname'] },
} as const satisfies PluginAuthConfig;
export type PCloudPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	hostname?: string;
	hooks?: PCloudPlugin<PCloudPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pcloudEndpoints>;
};

export type PCloudContext = CorsairPluginContext<
	typeof PCloudSchema,
	PCloudPluginOptions,
	undefined,
	typeof pcloudAuthConfig
>;
export type PCloudBoundEndpoints = BindEndpoints<typeof pcloudEndpoints>;

export type PCloudPlugin<T extends PCloudPluginOptions> = CorsairPlugin<
	'pcloud',
	typeof PCloudSchema,
	typeof pcloudEndpoints,
	{},
	T,
	'api_key',
	typeof pcloudAuthConfig
>;

export { pcloudEndpointSchemas };

export function pcloud<const T extends PCloudPluginOptions>(
	incoming: PCloudPluginOptions & T = {} as PCloudPluginOptions & T,
): PCloudPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'pcloud',
		authConfig: pcloudAuthConfig,
		oauthConfig: {
			providerName: 'pCloud',
			authUrl: 'https://my.pcloud.com/oauth2/authorize',
			tokenUrl:
				'https://' +
				apiHost(options.hostname ?? 'api.pcloud.com') +
				'/oauth2_token',
			scopes: [],
			authParams: { permissions: 'manageshares' },
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
		},
		schema: PCloudSchema,
		options,
		hooks: options.hooks,
		endpoints: pcloudEndpoints,
		webhooks: {},
		endpointMeta: pcloudEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof pcloudEndpoints
		>,
		endpointSchemas: pcloudEndpointSchemas,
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
			ctx: KeyBuilderContext<PCloudPluginOptions, typeof pcloudAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType !== (ctx.authType ?? 'api_key'))
				throw new AuthMissingError('pcloud', options.authType);
			const fallback =
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false &&
				ctx.authType !== 'managed';
			const value =
				(await stored(() => ctx.keys?.get_hostname?.())) ??
				(fallback ? options.hostname : undefined);
			if (!value) throw new AuthMissingError('pcloud', 'hostname');
			const host = apiHost(value);
			let token: string | null | undefined;
			if (!ctx.authType || ctx.authType === 'api_key')
				token =
					(await stored(() => ctx.keys?.get_api_key?.())) ??
					(fallback ? options.key : undefined);
			else {
				if (!ctx.keys) throw new AuthMissingError('pcloud', ctx.authType);
				if (ctx.authType === 'managed')
					token = await resolveManagedAccessToken(ctx, 'pcloud');
				else
					token = await getOAuthAccessToken(ctx, {
						plugin: 'pcloud',
						tokenUrl: 'https://' + host + '/oauth2_token',
						tokenAuthMethod: 'body',
					});
				const retry = ctx as { _refreshAuth?: () => Promise<string> };
				const refresh = retry._refreshAuth;
				if (refresh)
					retry._refreshAuth = async () =>
						JSON.stringify({ host, token: await refresh() });
			}
			if (!token || /[^!-~]/.test(token))
				throw new AuthMissingError('pcloud', options.authType);
			return JSON.stringify({ host, token });
		},
	};
}

export {
	pcloudEndpointInputSchemas,
	pcloudEndpointOutputSchemas,
} from './endpoints/types';
