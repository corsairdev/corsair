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

import { endpointMeta, endpointSchemas, endpoints } from './endpoints/index';
import { errorHandlers } from './error-handlers';
import { GoToMeetingSchema as schema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

// Keep the public schema structural. The package validator requires this
// directory import, which NodeNext consumers cannot resolve in declarations.
const GoToMeetingSchema = schema;
const secret = { account: ['webhook_secret', 'webhook_keys'] as const };
export const gotomeetingAuthConfig = {
	oauth_2: secret,
	managed: secret,
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://authentication.logmeininc.com/oauth/token';
export type GoToMeetingPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	webhookSecret?: string;
	webhookHooks?: GoToMeetingPlugin<GoToMeetingPluginOptions>['webhookHooks'];
	hooks?: GoToMeetingPlugin<GoToMeetingPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type GoToMeetingContext = CorsairPluginContext<
	typeof GoToMeetingSchema,
	GoToMeetingPluginOptions,
	undefined,
	typeof gotomeetingAuthConfig
>;
export type GoToMeetingBoundEndpoints = BindEndpoints<typeof endpoints>;

export type GoToMeetingPlugin<T extends GoToMeetingPluginOptions> =
	CorsairPlugin<
		'gotomeeting',
		typeof GoToMeetingSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		'oauth_2',
		typeof gotomeetingAuthConfig
	>;

export { endpointSchemas as gotomeetingEndpointSchemas };

export function gotomeeting<const T extends GoToMeetingPluginOptions>(
	incoming: GoToMeetingPluginOptions & T = {} as GoToMeetingPluginOptions & T,
): GoToMeetingPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'gotomeeting',
		authConfig: gotomeetingAuthConfig,
		oauthConfig: {
			providerName: 'GoTo Meeting',
			pkce: true,
			authUrl: 'https://authentication.logmeininc.com/oauth/authorize',
			tokenUrl,
			scopes: ['collab:'],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'basic',
		},
		schema: GoToMeetingSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: protect(options.webhookHooks),
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
		pluginWebhookMatcher: match,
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
				GoToMeetingPluginOptions,
				typeof gotomeetingAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			async function stored(
				get: () => Promise<string | null | undefined> | undefined,
			) {
				try {
					return await get();
				} catch (e) {
					if (!(e instanceof Error && /no dek found/i.test(e.message))) throw e;
				}
			}
			if (source === 'webhook') {
				return (
					(await stored(() => ctx.keys?.get_webhook_secret?.())) ??
					(fallback &&
					options.authType !== 'managed' &&
					ctx.authType !== 'managed'
						? options.webhookSecret
						: undefined) ??
					''
				);
			}
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('gotomeeting', 'managed');
				return resolveManagedAccessToken(ctx, 'gotomeeting');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('gotomeeting', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'gotomeeting',
					tokenUrl,
					tokenAuthMethod: 'basic',
				});
			}
			throw new AuthMissingError('gotomeeting', 'oauth_2');
		},
	};
}
export {
	gotomeetingEndpointInputSchemas,
	gotomeetingEndpointOutputSchemas,
} from './endpoints/types';
