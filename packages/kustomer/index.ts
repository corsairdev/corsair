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
	kustomerEndpointMeta,
	kustomerEndpointSchemas,
	kustomerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { KustomerSchema } from './schema';
import { matches, schemas, tenant, webhooks } from './webhooks';

export const kustomerAuthConfig = {
	oauth_2: {
		account: ['organization', 'hook_secret', 'organization_id'] as const,
	},
	api_key: {
		account: ['organization', 'organization_id', 'hook_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

export type KustomerPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	organization?: string;
	scopes?: string[];
	webhookHooks?: KustomerPlugin<KustomerPluginOptions>['webhookHooks'];
	hooks?: KustomerPlugin<KustomerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kustomerEndpoints>;
};

export type KustomerContext = CorsairPluginContext<
	typeof KustomerSchema,
	KustomerPluginOptions,
	undefined,
	typeof kustomerAuthConfig
>;
export type KustomerBoundEndpoints = BindEndpoints<typeof kustomerEndpoints>;

export type KustomerPlugin<T extends KustomerPluginOptions> = CorsairPlugin<
	'kustomer',
	typeof KustomerSchema,
	typeof kustomerEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof kustomerAuthConfig
>;

export { kustomerEndpointSchemas };

export function kustomer<const T extends KustomerPluginOptions>(
	incoming: KustomerPluginOptions & T = {} as KustomerPluginOptions & T,
): KustomerPlugin<T> {
	const oauthOrganization = connection.shape.organization.safeParse(
		incoming.organization,
	).data;
	if (incoming.authType === 'oauth_2' && !oauthOrganization)
		throw new AuthMissingError('kustomer', 'oauth_2');
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'kustomer',
		authConfig: kustomerAuthConfig,
		oauthConfig: oauthOrganization
			? {
					providerName: 'kustomer',
					authUrl:
						'https://' + oauthOrganization + '.kustomerapp.com/oauth/authorize',
					tokenUrl:
						'https://' + oauthOrganization + '.api.kustomerapp.com/oauth/token',
					scopes: options.scopes ?? [
						'org.permission.customer',
						'org.permission.conversation',
						'org.permission.message',
						'offline_access',
					],
					pkce: true,
					requiresRegisteredRedirect: true,
					tokenAuthMethod: 'body' as const,
				}
			: undefined,
		schema: KustomerSchema,
		options,
		hooks: options.hooks,
		endpoints: kustomerEndpoints,
		webhooks,
		webhookSchemas: schemas,
		pluginTenantWebhookMatcher: tenant,
		webhookHooks: options.webhookHooks,
		endpointMeta: kustomerEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof kustomerEndpoints
		>,
		endpointSchemas: kustomerEndpointSchemas,
		pluginWebhookMatcher: matches,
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
			ctx: KeyBuilderContext<KustomerPluginOptions, typeof kustomerAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') {
				const secret = await storedValue(() => ctx.keys?.get_hook_secret?.());
				const org = await storedValue(() => ctx.keys?.get_organization_id?.());
				if (!secret || !org || /[\r\n]/.test(org))
					throw new AuthMissingError('kustomer', 'api_key');
				return org + '\n' + secret;
			}
			if (options.authType === 'oauth_2' && ctx.authType !== 'oauth_2')
				throw new AuthMissingError('kustomer', 'oauth_2');
			const useDefaults =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('kustomer', 'oauth_2');
				const stored = await storedValue(() => ctx.keys?.get_organization());
				const org = stored ?? (useDefaults ? oauthOrganization : undefined);
				if (!oauthOrganization || org !== oauthOrganization)
					throw new AuthMissingError('kustomer', 'oauth_2');
				const key = await getOAuthAccessToken(ctx, {
					plugin: 'kustomer',
					tokenUrl:
						'https://' + oauthOrganization + '.api.kustomerapp.com/oauth/token',
					tokenAuthMethod: 'body',
				});
				return JSON.stringify({ key, organization: oauthOrganization });
			}
			const [key, organization] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_organization?.()),
			]);
			const parsed = connection.safeParse({
				key: key ?? (useDefaults ? options.key : undefined),
				organization:
					organization ?? (useDefaults ? options.organization : undefined),
			});
			if (!parsed.success) throw new AuthMissingError('kustomer', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	kustomerEndpointInputSchemas,
	kustomerEndpointOutputSchemas,
} from './endpoints/types';
