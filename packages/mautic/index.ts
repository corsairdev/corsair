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
import type { Connection } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { MauticSchema } from './schema';
import type { SafeHooks } from './webhooks';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const mauticAuthConfig = {
	api_key: { account: ['server', 'client_id'] as const },
	oauth_2: { account: ['server'] as const },
} as const satisfies PluginAuthConfig;

export type MauticPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Address of your Mautic, such as https://mautic.example.com. */
	server?: string;
	/** Public key of the API credentials, or a username. */
	clientId?: string;
	/** Secret key of the API credentials, or that user's password. */
	key?: string;
	hooks?: MauticPlugin<MauticPluginOptions>['hooks'];
	/** The secret of the webhook in Mautic. */
	webhookSecret?: string;
	webhookHooks?: SafeHooks;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MauticContext = CorsairPluginContext<
	typeof MauticSchema,
	MauticPluginOptions,
	undefined,
	typeof mauticAuthConfig
>;
export type MauticBoundEndpoints = BindEndpoints<typeof endpoints>;
export type MauticPlugin<T extends MauticPluginOptions> = CorsairPlugin<
	'mautic',
	typeof MauticSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof mauticAuthConfig
>;

export { endpointSchemas as mauticEndpointSchemas };
export {
	mauticEndpointInputSchemas,
	mauticEndpointOutputSchemas,
} from './endpoints/types';

const wrongAddress = () =>
	new Error(
		'Enter the address of your Mautic, such as https://mautic.example.com. It needs https, except on this computer.',
	);

/** Accepts the address of any Mautic page and keeps the folder Mautic is installed in. */
export function serverRoot(raw: string) {
	const text = raw.trim();
	let url: URL;
	try {
		url = new URL(
			/^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`,
		);
	} catch {
		throw wrongAddress();
	}
	const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		text.includes('\\') ||
		!(url.protocol === 'https:' || (url.protocol === 'http:' && local))
	)
		throw wrongAddress();
	const folder = url.pathname
		.replace(/\/(?:index(?:_dev)?\.php)?\/?(?:(?:s|api|oauth)(?:\/.*)?)?$/, '')
		.replace(/\/+$/, '');
	return url.origin + folder;
}

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		// An account that has never saved a key has no encryption key yet.
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function mautic<const T extends MauticPluginOptions>(
	incoming: MauticPluginOptions & T = {} as MauticPluginOptions & T,
): MauticPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const site = options.server ? serverRoot(options.server) : undefined;
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mautic',
		authConfig: mauticAuthConfig,
		// Each Mautic signs people in on its own address.
		oauthConfig: site
			? {
					providerName: 'Mautic',
					authUrl: `${site}/oauth/v2/authorize`,
					tokenUrl: `${site}/oauth/v2/token`,
					tokenAuthMethod: 'body',
					requiresRegisteredRedirect: true,
					scopes: [],
				}
			: undefined,
		schema: MauticSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks,
		webhookHooks: protectHooks(options.webhookHooks),
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
			ctx: KeyBuilderContext<MauticPluginOptions, typeof mauticAuthConfig>,
			source,
		) => {
			// Values from the options belong to the default account only.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await stored(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('mautic', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const address =
				(await stored(() => ctx.keys?.get_server?.())) ??
				(fallback ? options.server : undefined);
			if (!address?.trim()) throw new AuthMissingError('mautic', 'server');
			const server = serverRoot(address);
			const pack = (connection: Omit<Connection, 'server'>) =>
				JSON.stringify({ server, ...connection } satisfies Connection);
			if (options.authType !== (ctx.authType ?? 'api_key'))
				throw new AuthMissingError('mautic', options.authType);
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('mautic', 'oauth_2');
				// The refresh token only ever goes to the server the plugin was set up for.
				if (site !== server) throw new AuthMissingError('mautic', 'server');
				const bearer = (token: string) => {
					if (!token || /[^!-~]/.test(token))
						throw new AuthMissingError('mautic', 'oauth_2');
					return pack({ authorization: `Bearer ${token}` });
				};
				const token = await getOAuthAccessToken(ctx, {
					plugin: 'mautic',
					tokenUrl: `${server}/oauth/v2/token`,
					tokenAuthMethod: 'body',
				});
				// Core puts the renewed token in place of the key after a 401. Keep the server with it.
				const retry = ctx as { _refreshAuth?: () => Promise<string> };
				const refresh = retry._refreshAuth;
				if (refresh) retry._refreshAuth = async () => bearer(await refresh());
				return bearer(token);
			}
			const secret =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!secret) throw new AuthMissingError('mautic', 'api_key');
			const name = (
				(await stored(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId : undefined)
			)?.trim();
			if (!name) throw new AuthMissingError('mautic', 'client_id');
			// Mautic's public keys look like 1_3f8k…, so anything else is a username.
			if (!/^\d+_[a-z0-9]{20,}$/i.test(name))
				return pack({
					// Basic auth encodes the password, so it can hold any character.
					authorization: `Basic ${Buffer.from(`${name}:${secret}`).toString('base64')}`,
				});
			if (/[^!-~]/.test(secret))
				throw new AuthMissingError('mautic', 'api_key');
			return pack({
				credentials: { server, clientId: name, secret },
			});
		},
	};
}
