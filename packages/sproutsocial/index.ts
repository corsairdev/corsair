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
import { connection, storedValue } from './client';
import {
	sproutsocialEndpointMeta,
	sproutsocialEndpointSchemas,
	sproutsocialEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SproutSocialSchema } from './schema';

export const sproutsocialAuthConfig = {
	oauth_2: { account: ['customer_id'] as const },
	api_key: { account: ['customer_id', 'client_id'] as const },
} as const satisfies PluginAuthConfig;

export type SproutSocialPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	customerId?: string;
	clientId?: string;
	hooks?: SproutSocialPlugin<SproutSocialPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sproutsocialEndpoints>;
};

export type SproutSocialContext = CorsairPluginContext<
	typeof SproutSocialSchema,
	SproutSocialPluginOptions,
	undefined,
	typeof sproutsocialAuthConfig
>;
export type SproutSocialBoundEndpoints = BindEndpoints<
	typeof sproutsocialEndpoints
>;

export type SproutSocialPlugin<T extends SproutSocialPluginOptions> =
	CorsairPlugin<
		'sproutsocial',
		typeof SproutSocialSchema,
		typeof sproutsocialEndpoints,
		{},
		T,
		'api_key',
		typeof sproutsocialAuthConfig
	>;

export { sproutsocialEndpointSchemas };

export function sproutsocial<const T extends SproutSocialPluginOptions>(
	incoming: SproutSocialPluginOptions & T = {} as SproutSocialPluginOptions & T,
): SproutSocialPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sproutsocial',
		authConfig: sproutsocialAuthConfig,
		oauthConfig: {
			providerName: 'sproutsocial',
			authUrl:
				'https://identity.sproutsocial.com/oauth2/84e39c75-d770-45d9-90a9-7b79e3037d2c/v1/authorize',
			tokenUrl:
				'https://identity.sproutsocial.com/oauth2/84e39c75-d770-45d9-90a9-7b79e3037d2c/v1/token',
			scopes: ['organization_id'],
			pkce: true,
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body' as const,
		},
		schema: SproutSocialSchema,
		options,
		hooks: options.hooks,
		endpoints: sproutsocialEndpoints,
		webhooks: {},
		endpointMeta: sproutsocialEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof sproutsocialEndpoints
		>,
		endpointSchemas: sproutsocialEndpointSchemas,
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
				SproutSocialPluginOptions,
				typeof sproutsocialAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'oauth_2' && ctx.authType !== 'oauth_2')
				throw new AuthMissingError('sproutsocial', 'oauth_2');
			const useDefaults =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('sproutsocial', 'oauth_2');
				const stored = await storedValue(() => ctx.keys?.get_customer_id());
				const customerId =
					stored ?? (useDefaults ? options.customerId : undefined);
				if (!connection.shape.customerId.safeParse(customerId).success)
					throw new AuthMissingError('sproutsocial', 'oauth_2');
				const key = await getOAuthAccessToken(ctx, {
					plugin: 'sproutsocial',
					tokenUrl:
						'https://identity.sproutsocial.com/oauth2/84e39c75-d770-45d9-90a9-7b79e3037d2c/v1/token',
					tokenAuthMethod: 'body',
				});
				return JSON.stringify({ key, customerId, oauth: true });
			}
			const [key, customerId, clientId] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_customer_id?.()),
				storedValue(() => ctx.keys?.get_client_id?.()),
			]);
			const parsed = connection.safeParse({
				key: key ?? (useDefaults ? options.key : undefined),
				customerId:
					customerId ?? (useDefaults ? options.customerId : undefined),
				clientId: clientId ?? (useDefaults ? options.clientId : undefined),
			});
			if (!parsed.success)
				throw new AuthMissingError('sproutsocial', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	sproutsocialEndpointInputSchemas,
	sproutsocialEndpointOutputSchemas,
} from './endpoints/types';
