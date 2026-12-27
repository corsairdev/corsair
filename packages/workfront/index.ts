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
import { WorkfrontSchema } from './schema';
export const workfrontAuthConfig = {
	// client_id and the secret of a server-to-server credential.
	api_key: { account: ['client_id', 'domain', 'scopes'] },
	oauth_2: { account: ['app_id', 'domain'] },
	managed: { account: ['app_id', 'domain'] },
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://ims-na1.adobelogin.com/ims/token/v3';
const defaultAuthType = 'oauth_2' as const;
export type WorkfrontPluginOptions = {
	/** The client secret of a server-to-server credential. */
	key?: string;
	clientId?: string;
	/** Your Workfront address, such as acme.my.workfront.com. acme alone stands for acme.my.workfront.adobe.com. */
	domain?: string;
	/** The scopes of the server-to-server credential, from its cURL command in the Developer Console. */
	scopes?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: WorkfrontPlugin<WorkfrontPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type WorkfrontContext = CorsairPluginContext<
	typeof WorkfrontSchema,
	WorkfrontPluginOptions,
	undefined,
	typeof workfrontAuthConfig
>;
export type WorkfrontBoundEndpoints = BindEndpoints<typeof endpoints>;

export type WorkfrontPlugin<T extends WorkfrontPluginOptions> = CorsairPlugin<
	'workfront',
	typeof WorkfrontSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof workfrontAuthConfig
>;

export { endpointSchemas as workfrontEndpointSchemas };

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
/** The scopes in what people paste: with commas or spaces, or with scope= in front. */
const scopesOf = (pasted = '') =>
	pasted
		.trim()
		.replace(/^["']?scope=/i, '')
		.replace(/["']/g, '')
		.split(/[\s,]+/)
		.filter((name) => /^[\w.:/-]+$/.test(name))
		.join(',');
/** The host in what people paste: acme, acme.my.workfront.com or a page of it. */
function hostOf(pasted = '') {
	const host = pasted
		.trim()
		.toLowerCase()
		.replace(/^https:\/\//, '')
		.split(/[/?#]/)[0]!;
	const full = /^[a-z0-9-]+$/.test(host)
		? host + '.my.workfront.adobe.com'
		: host;
	return /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9-]+)?\.workfront(\.adobe)?\.com$/.test(
		full,
	)
		? full
		: undefined;
}

export function workfront<const T extends WorkfrontPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: WorkfrontPluginOptions & T = {} as WorkfrontPluginOptions & T,
): WorkfrontPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'workfront',
		authConfig: workfrontAuthConfig,
		oauthConfig: {
			providerName: 'Adobe',
			authUrl: 'https://ims-na1.adobelogin.com/ims/authorize/v2',
			tokenUrl: 'https://ims-na1.adobelogin.com/ims/token/v3',
			scopes: [
				'openid',
				'AdobeID',
				'profile',
				'additional_info.projectedProductContext',
				'offline_access',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: WorkfrontSchema,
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
				WorkfrontPluginOptions,
				typeof workfrontAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			// Options are for a single-tenant setup. A saved account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const domain = await stored(() => ctx.keys?.get_domain?.());
			// A sign-in is always a saved one, so its domain comes from there too.
			const signedIn = (client_id: string | undefined, token: string) => {
				const host = hostOf(domain);
				if (!host) throw new AuthMissingError('workfront', 'domain');
				// Core replaces the key with the renewed token, so it gets the same wrapping.
				const retry = ctx as { _refreshAuth?: () => Promise<string> };
				const refresh = retry._refreshAuth;
				if (refresh)
					retry._refreshAuth = async () =>
						JSON.stringify({ host, client_id, token: await refresh() });
				return JSON.stringify({ host, client_id, token });
			};
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('workfront', 'managed');
				const client = await stored(() => ctx.keys?.get_app_id?.());
				return signedIn(
					client,
					await resolveManagedAccessToken(ctx, 'workfront'),
				);
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('workfront', 'oauth_2');
				const app = await ctx.keys.get_integration_credentials();
				const client =
					app.client_id ?? (await stored(() => ctx.keys?.get_app_id?.()));
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'workfront',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
				return signedIn(client, token);
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('workfront', 'api_key');
			const saved = {
				key: await stored(() => ctx.keys?.get_api_key?.()),
				clientId: await stored(() => ctx.keys?.get_client_id?.()),
				scopes: await stored(() => ctx.keys?.get_scopes?.()),
				domain,
			};
			// Saved values and options are never mixed: options count only when nothing is saved.
			const inline = fallback && Object.values(saved).every((value) => !value);
			const {
				key,
				clientId,
				scopes,
				domain: pasted,
			} = inline ? options : saved;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('workfront', 'api_key');
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('workfront', 'client_id');
			const host = hostOf(pasted);
			if (!host) throw new AuthMissingError('workfront', 'domain');
			const scope = scopesOf(scopes);
			if (!scope) throw new AuthMissingError('workfront', 'scopes');
			return JSON.stringify({
				host,
				client_id: clientId,
				secret: key,
				scopes: scope,
			});
		},
	};
}
