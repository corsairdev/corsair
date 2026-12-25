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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { host } from './host';
import { CheckfrontSchema } from './schema';
export const checkfrontAuthConfig = {
	oauth_2: { account: ['host'] as const },
} as const satisfies PluginAuthConfig;

export type CheckfrontPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** The address of the company, such as your-company.checkfront.com. */
	host?: string;
	hooks?: CheckfrontPlugin<CheckfrontPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type CheckfrontContext = CorsairPluginContext<
	typeof CheckfrontSchema,
	CheckfrontPluginOptions,
	undefined,
	typeof checkfrontAuthConfig
>;
export type CheckfrontBoundEndpoints = BindEndpoints<typeof endpoints>;
export type CheckfrontPlugin<T extends CheckfrontPluginOptions> = CorsairPlugin<
	'checkfront',
	typeof CheckfrontSchema,
	typeof endpoints,
	never,
	T,
	'oauth_2',
	typeof checkfrontAuthConfig
>;

export { endpointSchemas as checkfrontEndpointSchemas };
export {
	checkfrontEndpointInputSchemas,
	checkfrontEndpointOutputSchemas,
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

export function checkfront<const T extends CheckfrontPluginOptions>(
	incoming: CheckfrontPluginOptions & T = {} as CheckfrontPluginOptions & T,
): CheckfrontPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'checkfront',
		authConfig: checkfrontAuthConfig,
		// Each company signs in at its own address.
		...(options.host && {
			oauthConfig: {
				providerName: 'Checkfront',
				authUrl: `https://${host(options.host)}/oauth/`,
				tokenUrl: `https://${host(options.host)}/oauth/token/`,
				// Checkfront has no scopes: a sign-in may do what the staff member may do.
				scopes: [],
				tokenAuthMethod: 'basic' as const,
				requiresRegisteredRedirect: true,
			},
		}),
		schema: CheckfrontSchema,
		options,
		hooks: options.hooks,
		endpoints,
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
				CheckfrontPluginOptions,
				typeof checkfrontAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType !== 'oauth_2' || !ctx.keys)
				throw new AuthMissingError('checkfront', 'oauth_2');
			// Options are for a single-tenant setup; a stored address always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const address =
				(await storedValue(() => ctx.keys?.get_host?.())) ||
				(fallback ? options.host : undefined);
			if (!address) throw new AuthMissingError('checkfront', 'host');
			const name = host(address);
			const pack = (token: string) => {
				if (!token || /[^!-~]/.test(token))
					throw new AuthMissingError('checkfront', 'access_token');
				return JSON.stringify({ host: name, token });
			};
			const token = await getOAuthAccessToken(ctx, {
				plugin: 'checkfront',
				tokenUrl: `https://${name}/oauth/token/`,
				tokenAuthMethod: 'basic',
			});
			// Core renews the token once after status 401.
			const target = ctx as { _refreshAuth?: () => Promise<string> };
			const renew = target._refreshAuth;
			if (renew) target._refreshAuth = async () => pack(await renew());
			return pack(token);
		},
	};
}
