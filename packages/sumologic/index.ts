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
import { deployment } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { SumoLogicSchema } from './schema';
export const sumologicAuthConfig = {
	oauth_2: {},
	api_key: { account: ['access_id', 'region'] },
} as const satisfies PluginAuthConfig;

export type SumoLogicPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	accessId?: string;
	region?: string;
	hooks?: SumoLogicPlugin<SumoLogicPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SumoLogicContext = CorsairPluginContext<
	typeof SumoLogicSchema,
	SumoLogicPluginOptions,
	undefined,
	typeof sumologicAuthConfig
>;
export type SumoLogicBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SumoLogicPlugin<T extends SumoLogicPluginOptions> = CorsairPlugin<
	'sumologic',
	typeof SumoLogicSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof sumologicAuthConfig
>;

export { endpointSchemas as sumologicEndpointSchemas };
export {
	sumologicEndpointInputSchemas,
	sumologicEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function sumologic<const T extends SumoLogicPluginOptions>(
	incoming: SumoLogicPluginOptions & T = {} as SumoLogicPluginOptions & T,
): SumoLogicPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const region = deployment(options.region ?? 'us1');
	const service =
		'https://service.' +
		(region === 'us1' ? '' : region + '.') +
		'sumologic.com/oauth2';
	const tokenUrl = service + '/token';
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sumologic',
		authConfig: sumologicAuthConfig,
		oauthConfig: {
			providerName: 'sumologic',
			authUrl: service + '/authorize',
			tokenUrl,
			scopes: [],
			tokenAuthMethod: 'body',
			pkce: true,
		},
		schema: SumoLogicSchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhooks: {},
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
				SumoLogicPluginOptions,
				typeof sumologicAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			if (options.authType === 'oauth_2' && ctx.authType !== 'oauth_2')
				throw new AuthMissingError('sumologic', 'oauth_2');
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('sumologic', 'oauth_2');
				const key = await getOAuthAccessToken(ctx, {
					plugin: 'sumologic',
					tokenUrl,
					tokenAuthMethod: 'body',
				});

				const encode = (access: string) =>
					JSON.stringify({
						key: access,
						oauth: true,
						region: deployment(options.region ?? 'us1'),
					});
				const context = ctx as typeof ctx & {
					_refreshAuth?: () => Promise<string>;
				};
				const refresh = context._refreshAuth;
				if (refresh) context._refreshAuth = async () => encode(await refresh());
				return encode(key);
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('sumologic', 'api_key');
			const accessId =
				(await storedValue(() => ctx.keys?.get_access_id?.())) ??
				(fallback ? options.accessId?.trim() : undefined);
			if (!accessId || /[\r\n]/.test(accessId))
				throw new AuthMissingError('sumologic', 'access_id');
			const region =
				(await storedValue(() => ctx.keys?.get_region?.())) ??
				(fallback ? options.region?.trim() : undefined);
			if (!region || /[\r\n]/.test(region))
				throw new AuthMissingError('sumologic', 'region');
			const oauth = false;
			deployment(region);
			return JSON.stringify({ oauth, key, accessId, region });
		},
	};
}
