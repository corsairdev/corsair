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
import { RunsignupSchema } from './schema';

export const runsignupAuthConfig = {
	oauth_2: { account: ['caller_token', 'caller_secret'] as const },
	managed: { account: ['caller_token', 'caller_secret'] as const },
} as const satisfies PluginAuthConfig;

export type RunsignupPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Token and password of an API caller registration: https://runsignup.com/API/ApiKeys. Every call needs them from January 2027. */
	callerToken?: string;
	callerSecret?: string;
	hooks?: RunsignupPlugin<RunsignupPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type RunsignupContext = CorsairPluginContext<
	typeof RunsignupSchema,
	RunsignupPluginOptions,
	undefined,
	typeof runsignupAuthConfig
>;
export type RunsignupBoundEndpoints = BindEndpoints<typeof endpoints>;
export type RunsignupPlugin<T extends RunsignupPluginOptions> = CorsairPlugin<
	'runsignup',
	typeof RunsignupSchema,
	typeof endpoints,
	never,
	T,
	'oauth_2',
	typeof runsignupAuthConfig
>;

export { endpointSchemas as runsignupEndpointSchemas };
export {
	runsignupEndpointInputSchemas,
	runsignupEndpointOutputSchemas,
} from './endpoints/types';

const tokenUrl =
	'https://api.runsignup.com/rest/v2/auth/auth-code-redemption.json';
/** A new access token comes from another address than the first one. */
const renewUrl = 'https://api.runsignup.com/rest/v2/auth/refresh-token.json';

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

export function runsignup<const T extends RunsignupPluginOptions>(
	incoming: RunsignupPluginOptions & T = {} as RunsignupPluginOptions & T,
): RunsignupPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'runsignup',
		authConfig: runsignupAuthConfig,
		oauthConfig: {
			providerName: 'RunSignup',
			authUrl: 'https://api.runsignup.com/Profile/OAuth2/RequestGrant',
			tokenUrl,
			// rsu_api_read covers the reads, rsu_api_write the changes.
			scopes: ['rsu_api_read', 'rsu_api_write'],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		schema: RunsignupSchema,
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
				RunsignupPluginOptions,
				typeof runsignupAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			if (
				(ctx.authType !== 'managed' && ctx.authType !== 'oauth_2') ||
				ctx.authType !== options.authType ||
				!ctx.keys
			)
				throw new AuthMissingError('runsignup', options.authType);
			const saved = {
				callerToken: await storedValue(() => ctx.keys?.get_caller_token?.()),
				callerSecret: await storedValue(() => ctx.keys?.get_caller_secret?.()),
			};
			// The two belong to one registration, so the options count only when nothing is saved.
			const { callerToken, callerSecret } =
				fallback && !saved.callerToken && !saved.callerSecret ? options : saved;
			for (const value of [callerToken, callerSecret])
				if (value && /[^!-~]/.test(value))
					throw new AuthMissingError('runsignup', 'caller_token');
			const caller =
				callerToken && callerSecret ? { callerToken, callerSecret } : {};
			const pack = (token: string) => {
				if (!token || /[^!-~]/.test(token))
					throw new AuthMissingError('runsignup', 'access_token');
				return JSON.stringify({ token, lane: ctx.tenantId, ...caller });
			};
			const token =
				ctx.authType === 'managed'
					? await resolveManagedAccessToken(ctx, 'runsignup')
					: await getOAuthAccessToken(ctx, {
							plugin: 'runsignup',
							tokenUrl: renewUrl,
							tokenAuthMethod: 'body',
						});
			// Core renews the token once after status 401.
			const target = ctx as { _refreshAuth?: () => Promise<string> };
			const renew = target._refreshAuth;
			if (renew) target._refreshAuth = async () => pack(await renew());
			return pack(token);
		},
	};
}
