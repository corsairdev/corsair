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
import { MailupSchema } from './schema';
export const mailupAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://services.mailup.com/Authorization/OAuth/Token';
const defaultAuthType = 'oauth_2' as const;
export type MailupPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;

	hooks?: MailupPlugin<MailupPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MailupContext = CorsairPluginContext<
	typeof MailupSchema,
	MailupPluginOptions,
	undefined,
	typeof mailupAuthConfig
>;
export type MailupBoundEndpoints = BindEndpoints<typeof endpoints>;

export type MailupPlugin<T extends MailupPluginOptions> = CorsairPlugin<
	'mailup',
	typeof MailupSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof mailupAuthConfig
>;

export { endpointSchemas as mailupEndpointSchemas };

export function mailup<const T extends MailupPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: MailupPluginOptions & T = {} as MailupPluginOptions & T,
): MailupPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mailup',
		authConfig: mailupAuthConfig,
		oauthConfig: {
			providerName: 'MailUp',
			authUrl: 'https://services.mailup.com/Authorization/OAuth/LogOn',
			tokenUrl: 'https://services.mailup.com/Authorization/OAuth/Token',
			scopes: [],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: MailupSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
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
			ctx: KeyBuilderContext<MailupPluginOptions, typeof mailupAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('mailup', 'managed');
				return resolveManagedAccessToken(ctx, 'mailup');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('mailup', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'mailup',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			throw new AuthMissingError('mailup', 'oauth_2');
		},
	};
}
