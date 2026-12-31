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
import { NginxProxyManagerSchema } from './schema';

export const nginxproxymanagerAuthConfig = {
	api_key: { account: ['base_url', 'username'] as const },
} as const satisfies PluginAuthConfig;

export type NginxProxyManagerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	username?: string;
	key?: string;
	hooks?: NginxProxyManagerPlugin<NginxProxyManagerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type NginxProxyManagerContext = CorsairPluginContext<
	typeof NginxProxyManagerSchema,
	NginxProxyManagerPluginOptions,
	undefined,
	typeof nginxproxymanagerAuthConfig
>;
export type NginxProxyManagerBoundEndpoints = BindEndpoints<typeof endpoints>;
export type NginxProxyManagerPlugin<T extends NginxProxyManagerPluginOptions> =
	CorsairPlugin<
		'nginxproxymanager',
		typeof NginxProxyManagerSchema,
		typeof endpoints,
		never,
		T,
		'api_key',
		typeof nginxproxymanagerAuthConfig
	>;

export { endpointSchemas as nginxproxymanagerEndpointSchemas };
export {
	nginxproxymanagerEndpointInputSchemas,
	nginxproxymanagerEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function nginxproxymanager<
	const T extends NginxProxyManagerPluginOptions,
>(
	incoming: NginxProxyManagerPluginOptions &
		T = {} as NginxProxyManagerPluginOptions & T,
): NginxProxyManagerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'nginxproxymanager',
		authConfig: nginxproxymanagerAuthConfig,
		schema: NginxProxyManagerSchema,
		options,
		hooks: options.hooks,
		endpoints,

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
			ctx: KeyBuilderContext<
				NginxProxyManagerPluginOptions,
				typeof nginxproxymanagerAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				username: await storedValue(() => ctx.keys?.get_username?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, username, key } = inline ? options : stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('nginxproxymanager', 'base_url');
			if (!username || /\p{Cc}/u.test(username))
				throw new AuthMissingError('nginxproxymanager', 'username');
			if (!key || /\p{Cc}/u.test(key))
				throw new AuthMissingError('nginxproxymanager', 'api_key');
			return JSON.stringify({ baseUrl, username, key });
		},
	};
}
