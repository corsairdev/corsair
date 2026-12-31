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
import { PlandaySchema } from './schema';

export const plandayAuthConfig = {
	api_key: { account: ['app_id'] as const },
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type PlandayPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** The Token on the card of your app, under Settings > Integrations > API Access. */
	key?: string;
	/** The Application ID on the same card. */
	appId?: string;
	hooks?: PlandayPlugin<PlandayPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PlandayContext = CorsairPluginContext<
	typeof PlandaySchema,
	PlandayPluginOptions,
	undefined,
	typeof plandayAuthConfig
>;
export type PlandayBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PlandayPlugin<T extends PlandayPluginOptions> = CorsairPlugin<
	'planday',
	typeof PlandaySchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof plandayAuthConfig
>;

export { endpointSchemas as plandayEndpointSchemas };
export {
	plandayEndpointInputSchemas,
	plandayEndpointOutputSchemas,
} from './endpoints/types';

const tokenUrl = 'https://id.planday.com/connect/token';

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

export function planday<const T extends PlandayPluginOptions>(
	incoming: PlandayPluginOptions & T = {} as PlandayPluginOptions & T,
): PlandayPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'planday',
		authConfig: plandayAuthConfig,
		oauthConfig: {
			providerName: 'Planday',
			authUrl: 'https://id.planday.com/connect/authorize',
			tokenUrl,
			// Planday accepts only scopes that are selected on the app.
			scopes: [
				'openid',
				'offline_access',
				'absence:create',
				'absence:read',
				'absence:update',
				'absencesettings:create',
				'absencesettings:delete',
				'absencesettings:read',
				'absencesettings:update',
				'contractrules:read',
				'contractrules:update',
				'datacenter:create',
				'datacenter:read',
				'department:create',
				'department:delete',
				'department:read',
				'department:update',
				'employee:create',
				'employee:history',
				'employee:read',
				'employee:update',
				'employeegroup:create',
				'employeegroup:delete',
				'employeegroup:read',
				'employeegroup:update',
				'employeetype:read',
				'payrates:read',
				'payrates:update',
				'payroll:read',
				'punchclockshift:create',
				'punchclockshift:read',
				'revenue:delete',
				'revenue:read',
				'revenue:set',
				'revenue:update',
				'salaries:read',
				'salaries:update',
				'securitygroupmembership:delete',
				'securitygroupmembership:read',
				'securitygroupmembership:update',
				'securitygroups:read',
				'shift:create',
				'shift:delete',
				'shift:read',
				'shift:update',
				'shiftposition:create',
				'shiftposition:delete',
				'shiftposition:read',
				'shiftposition:update',
				'shifttype:create',
				'shifttype:read',
				'shifttype:update',
				'skill:create',
				'skill:delete',
				'skill:update',
				'timeandcost:read',
			],
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			pkce: true,
		},
		schema: PlandaySchema,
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
			ctx: KeyBuilderContext<PlandayPluginOptions, typeof plandayAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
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
					throw new AuthMissingError('planday', options.authType);
				const pack = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('planday', 'access_token');
					return JSON.stringify({ token });
				};
				const token =
					ctx.authType === 'managed'
						? await resolveManagedAccessToken(ctx, 'planday')
						: await getOAuthAccessToken(ctx, {
								plugin: 'planday',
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
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
				appId: await storedValue(() => ctx.keys?.get_app_id?.()),
			};
			// The two belong together, so the options count only when nothing is saved.
			const { key, appId } =
				fallback && !saved.key && !saved.appId ? options : saved;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('planday', 'api_key');
			if (!appId || /[^!-~]/.test(appId))
				throw new AuthMissingError('planday', 'app_id');
			return JSON.stringify({ key, appId });
		},
	};
}
