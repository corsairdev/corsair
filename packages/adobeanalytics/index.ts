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
import { AdobeanalyticsSchema } from './schema';
export const adobeanalyticsAuthConfig = {
	// client_id and the secret of a server-to-server credential.
	api_key: { account: ['client_id', 'company_id', 'scopes'] },
	// Adobe wants the ID of the app that issued the token on every call.
	oauth_2: { account: ['app_id', 'company_id'] },
	managed: { account: ['app_id', 'company_id'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://ims-na1.adobelogin.com/ims/token/v3';
const defaultAuthType = 'oauth_2' as const;
export type AdobeanalyticsPluginOptions = {
	/** The client secret of a server-to-server credential. */
	key?: string;
	clientId?: string;
	/** globalCompanyId, needed when the sign-in reaches several companies. */
	companyId?: string;
	/** Scopes of a server-to-server credential, when they differ from the usual ones. */
	scopes?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: AdobeanalyticsPlugin<AdobeanalyticsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AdobeanalyticsContext = CorsairPluginContext<
	typeof AdobeanalyticsSchema,
	AdobeanalyticsPluginOptions,
	undefined,
	typeof adobeanalyticsAuthConfig
>;
export type AdobeanalyticsBoundEndpoints = BindEndpoints<typeof endpoints>;

export type AdobeanalyticsPlugin<T extends AdobeanalyticsPluginOptions> =
	CorsairPlugin<
		'adobeanalytics',
		typeof AdobeanalyticsSchema,
		typeof endpoints,
		{},
		T,
		typeof defaultAuthType,
		typeof adobeanalyticsAuthConfig
	>;

export { endpointSchemas as adobeanalyticsEndpointSchemas };

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function adobeanalytics<const T extends AdobeanalyticsPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: AdobeanalyticsPluginOptions &
		T = {} as AdobeanalyticsPluginOptions & T,
): AdobeanalyticsPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'adobeanalytics',
		authConfig: adobeanalyticsAuthConfig,
		oauthConfig: {
			providerName: 'Adobe',
			authUrl: 'https://ims-na1.adobelogin.com/ims/authorize/v2',
			tokenUrl: 'https://ims-na1.adobelogin.com/ims/token/v3',
			scopes: [
				'openid',
				'AdobeID',
				'read_organizations',
				'additional_info.projectedProductContext',
				'additional_info.job_function',
				'offline_access',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: AdobeanalyticsSchema,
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
			ctx: KeyBuilderContext<
				AdobeanalyticsPluginOptions,
				typeof adobeanalyticsAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			// Options are for a single-tenant setup. A saved account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			// A sign-in is always a saved one, so its company comes from there too.
			const company_id = await stored(() => ctx.keys?.get_company_id?.());
			const signedIn = (client_id: string, token: string) => {
				// Core replaces the key with the renewed token, so it gets the same wrapping.
				const retry = ctx as { _refreshAuth?: () => Promise<string> };
				const refresh = retry._refreshAuth;
				if (refresh)
					retry._refreshAuth = async () =>
						JSON.stringify({ client_id, company_id, token: await refresh() });
				return JSON.stringify({ client_id, company_id, token });
			};
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('adobeanalytics', 'managed');
				const client = await ctx.keys.get_app_id();
				if (!client) throw new AuthMissingError('adobeanalytics', 'managed');
				return signedIn(
					client,
					await resolveManagedAccessToken(ctx, 'adobeanalytics'),
				);
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('adobeanalytics', 'oauth_2');
				const app = await ctx.keys.get_integration_credentials();
				// Hub sends the ID of the app with the sign-in. Its secret stays on Hub.
				const client = app.client_id ?? (await ctx.keys.get_app_id?.());
				if (!client) throw new AuthMissingError('adobeanalytics', 'client_id');
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'adobeanalytics',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
				return signedIn(client, token);
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('adobeanalytics', 'api_key');
			const saved = {
				key: await stored(() => ctx.keys?.get_api_key?.()),
				clientId: await stored(() => ctx.keys?.get_client_id?.()),
				scopes: await stored(() => ctx.keys?.get_scopes?.()),
				companyId: company_id,
			};
			// Saved values and options are never mixed: options count only when nothing is saved.
			const inline = fallback && Object.values(saved).every((value) => !value);
			const { key, clientId, scopes, companyId } = inline ? options : saved;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('adobeanalytics', 'api_key');
			if (!clientId) throw new AuthMissingError('adobeanalytics', 'client_id');
			return JSON.stringify({
				client_id: clientId,
				company_id: companyId,
				secret: key,
				scopes,
			});
		},
	};
}
