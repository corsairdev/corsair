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
import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';

import {
	intervalsicuEndpointMeta,
	intervalsicuEndpointSchemas,
	intervalsicuEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { IntervalsIcuSchema } from './schema';

export const intervalsicuAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
export type IntervalsIcuPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	hooks?: IntervalsIcuPlugin<IntervalsIcuPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof intervalsicuEndpoints>;
};

export type IntervalsIcuContext = CorsairPluginContext<
	typeof IntervalsIcuSchema,
	IntervalsIcuPluginOptions,
	undefined,
	typeof intervalsicuAuthConfig
>;
export type IntervalsIcuBoundEndpoints = BindEndpoints<
	typeof intervalsicuEndpoints
>;

export type IntervalsIcuPlugin<T extends IntervalsIcuPluginOptions> =
	CorsairPlugin<
		'intervalsicu',
		typeof IntervalsIcuSchema,
		typeof intervalsicuEndpoints,
		{},
		T,
		'oauth_2',
		typeof intervalsicuAuthConfig
	>;

export { intervalsicuEndpointSchemas };

export function intervalsicu<const T extends IntervalsIcuPluginOptions>(
	incoming: IntervalsIcuPluginOptions & T = {} as IntervalsIcuPluginOptions & T,
): IntervalsIcuPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'intervalsicu',
		authConfig: intervalsicuAuthConfig,
		oauthConfig: {
			providerName: 'Intervals.icu',
			authUrl: 'https://intervals.icu/oauth/authorize',
			tokenUrl: 'https://intervals.icu/api/oauth/token',
			// The service requires commas. The SDK joins separate list entries with spaces.
			scopes: [
				'ACTIVITY:WRITE,WELLNESS:WRITE,CALENDAR:WRITE,CHATS:WRITE,LIBRARY:WRITE,SETTINGS:WRITE',
			],
			pkce: true,
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: IntervalsIcuSchema,
		options,
		hooks: options.hooks,
		endpoints: intervalsicuEndpoints,
		webhooks: {},
		endpointMeta: intervalsicuEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof intervalsicuEndpoints
		>,
		endpointSchemas: intervalsicuEndpointSchemas,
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
			ctx: KeyBuilderContext<
				IntervalsIcuPluginOptions,
				typeof intervalsicuAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';

			if (ctx.authType === 'managed' && ctx.keys)
				return resolveManagedAccessToken(ctx, 'intervalsicu');
			if (
				options.authType === 'managed' ||
				ctx.authType !== 'oauth_2' ||
				!ctx.keys
			)
				throw new AuthMissingError('intervalsicu', 'oauth_2');
			const access = await ctx.keys.get_access_token();
			if (!access || !/^[!-~]+$/.test(access))
				throw new AuthMissingError('intervalsicu', 'oauth_2');
			return access;
		},
	};
}
export {
	intervalsicuEndpointInputSchemas,
	intervalsicuEndpointOutputSchemas,
} from './endpoints/types';
