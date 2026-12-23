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
import { SupersetSchema } from './schema';
import { serverUrl } from './server';
export const supersetAuthConfig = {
	api_key: { account: ['server_url', 'username', 'provider', 'preset_token'] },
} as const satisfies PluginAuthConfig;

export type SupersetPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	serverUrl?: string;
	username?: string;
	provider?: 'db' | 'ldap';
	presetToken?: string;
	hooks?: SupersetPlugin<SupersetPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SupersetContext = CorsairPluginContext<
	typeof SupersetSchema,
	SupersetPluginOptions,
	undefined,
	typeof supersetAuthConfig
>;
export type SupersetBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SupersetPlugin<T extends SupersetPluginOptions> = CorsairPlugin<
	'superset',
	typeof SupersetSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof supersetAuthConfig
>;

export { endpointSchemas as supersetEndpointSchemas };
export {
	supersetEndpointInputSchemas,
	supersetEndpointOutputSchemas,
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

export function superset<const T extends SupersetPluginOptions>(
	incoming: SupersetPluginOptions & T = {} as SupersetPluginOptions & T,
): SupersetPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'superset',
		authConfig: supersetAuthConfig,
		schema: SupersetSchema,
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
			ctx: KeyBuilderContext<SupersetPluginOptions, typeof supersetAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const site = await storedValue(() => ctx.keys?.get_server_url?.());
			// A site and its credentials form one unit. Never fill gaps from another connection.
			const local = fallback && !stored && !site;
			const key = local ? options.key : stored;
			const host = local ? options.serverUrl : site;
			if (!host) throw new AuthMissingError('superset', 'server_url');
			const server = serverUrl(host);
			const username =
				(await storedValue(() => ctx.keys?.get_username?.())) ??
				(local ? options.username : undefined);
			const provider =
				(await storedValue(() => ctx.keys?.get_provider?.())) ??
				(local ? options.provider : undefined) ??
				'db';
			const presetToken =
				(await storedValue(() => ctx.keys?.get_preset_token?.())) ??
				(local ? options.presetToken : undefined);
			if (
				!key?.trim() ||
				/[\x00-\x1f\x7f]/.test(key) ||
				(!username && /[^\x21-\x7e]/.test(key))
			)
				throw new AuthMissingError('superset', 'api_key');
			if (
				!['db', 'ldap'].includes(provider) ||
				(username && (!username.trim() || /[\x00-\x1f\x7f]/.test(username)))
			)
				throw new Error('Check the Superset username and provider.');
			if (
				presetToken &&
				(!/^[!-~]+$/.test(presetToken) ||
					username ||
					!/^https:\/\/[\w-]+\.[\w-]+\.(?:app\.)?preset\.io$/.test(server))
			)
				throw new Error(
					'Use a Preset workspace URL and API token with its secret.',
				);
			if (username && /(^|\.)preset\.io$/i.test(new URL(server).hostname))
				throw new Error('Use Preset API credentials for hosted workspaces.');
			return JSON.stringify({ server, username, provider, presetToken, key });
		},
	};
}
