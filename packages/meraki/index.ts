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
import { MerakiSchema } from './schema';
export const merakiAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

export type MerakiPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	/** Meraki API key. A stored account key takes precedence. */
	key?: string;
	hooks?: MerakiPlugin<MerakiPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MerakiContext = CorsairPluginContext<
	typeof MerakiSchema,
	MerakiPluginOptions,
	undefined,
	typeof merakiAuthConfig
>;
export type MerakiBoundEndpoints = BindEndpoints<typeof endpoints>;
export type MerakiPlugin<T extends MerakiPluginOptions> = CorsairPlugin<
	'meraki',
	typeof MerakiSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof merakiAuthConfig
>;

export { endpointSchemas as merakiEndpointSchemas };
export {
	merakiEndpointInputSchemas,
	merakiEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await get();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function meraki<const T extends MerakiPluginOptions>(
	incoming: MerakiPluginOptions & T = {} as MerakiPluginOptions & T,
): MerakiPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'meraki',
		authConfig: merakiAuthConfig,
		oauthConfig: {
			providerName: 'Cisco Meraki',
			authUrl: 'https://as.meraki.com/oauth/authorize',
			tokenUrl: 'https://as.meraki.com/oauth/token',
			scopes: [
				'dashboard:general:config:read',
				'dashboard:general:config:write',
				'dashboard:general:telemetry:read',
				'dashboard:general:telemetry:write',
				'dashboard:iam:config:read',
				'dashboard:iam:config:write',
				'dashboard:licensing:config:write',
				'sdwan:config:read',
				'sdwan:config:write',
				'sdwan:telemetry:read',
				'sdwan:telemetry:write',
				'switch:config:read',
				'switch:config:write',
				'switch:telemetry:read',
				'wireless:config:read',
				'wireless:config:write',
				'wireless:telemetry:read',
			],
			tokenAuthMethod: 'basic',
			pkce: false,
			requiresRegisteredRedirect: true,
		},
		schema: MerakiSchema,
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
			ctx: KeyBuilderContext<MerakiPluginOptions, typeof merakiAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('meraki', 'managed');
				return resolveManagedAccessToken(ctx, 'meraki');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('meraki', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'meraki',
					tokenUrl: 'https://as.meraki.com/oauth/token',
					tokenAuthMethod: 'basic',
				});
			}
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^\x21-\x7e]/.test(key))
				throw new AuthMissingError('meraki', 'api_key');
			return key;
		},
	};
}
