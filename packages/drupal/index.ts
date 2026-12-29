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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';

import { errorHandlers } from './error-handlers';
import { oauth } from './oauth';
import { DrupalSchema } from './schema';
import { serverUrl } from './server';
export const drupalAuthConfig = {
	api_key: { account: ['server_url', 'username'] },
	oauth_2: { account: ['server_url'] },
} as const satisfies PluginAuthConfig;
export type DrupalPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	key?: string;
	username?: string;
	serverUrl?: string;
	scopes?: string[];
	hooks?: DrupalPlugin<DrupalPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DrupalContext = CorsairPluginContext<
	typeof DrupalSchema,
	DrupalPluginOptions,
	undefined,
	typeof drupalAuthConfig
>;
export type DrupalBoundEndpoints = BindEndpoints<typeof endpoints>;
export type DrupalPlugin<T extends DrupalPluginOptions> = CorsairPlugin<
	'drupal',
	typeof DrupalSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof drupalAuthConfig
>;

export { endpointSchemas as drupalEndpointSchemas };
export {
	drupalEndpointInputSchemas,
	drupalEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function drupal<const T extends DrupalPluginOptions>(
	incoming: DrupalPluginOptions & T = {} as DrupalPluginOptions & T,
): DrupalPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const configured = options.serverUrl
		? serverUrl(options.serverUrl)
		: undefined;
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'drupal',
		authConfig: drupalAuthConfig,
		oauthConfig: configured
			? {
					providerName: 'Drupal Simple OAuth',
					authUrl: configured + '/oauth/authorize',
					tokenUrl: configured + '/oauth/token',
					scopes: options.scopes ?? [],
					tokenAuthMethod: 'body',
					pkce: true,
					requiresRegisteredRedirect: true,
				}
			: undefined,
		schema: DrupalSchema,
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
			ctx: KeyBuilderContext<DrupalPluginOptions, typeof drupalAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';

			const stored = await storedValue(() => ctx.keys?.get_server_url?.());
			const host = stored ? serverUrl(stored) : undefined;
			if (ctx.authType === 'oauth_2' || options.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('drupal', 'oauth_2');
				if (host && configured && host !== configured)
					throw new Error('Drupal server does not match the registered site.');
				const site = host ?? configured;
				if (!site || !site.startsWith('https://'))
					throw new AuthMissingError('drupal', 'server_url');
				return oauth(ctx, site);
			}
			// A Basic password must never be paired with a different account's site.
			const storedPassword = await storedValue(() => ctx.keys?.get_api_key?.());
			const local = fallback && !host && !storedPassword;
			const server = local ? configured : host;
			if (!server) throw new AuthMissingError('drupal', 'server_url');
			const username =
				(await storedValue(() => ctx.keys?.get_username?.())) ??
				(local ? options.username : undefined);
			const password = local ? options.key : storedPassword;
			if (!username?.trim() || /[:\x00-\x1f\x7f]/.test(username))
				throw new AuthMissingError('drupal', 'username');
			if (!password?.trim() || /[\x00-\x1f\x7f]/.test(password))
				throw new AuthMissingError('drupal', 'api_key');
			return JSON.stringify({
				server,
				authorization:
					'Basic ' + Buffer.from(username + ':' + password).toString('base64'),
			});
		},
	};
}
