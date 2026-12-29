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
import { ProxmoxSchema } from './schema';

export const proxmoxAuthConfig = {
	api_key: { account: ['base_url', 'username'] as const },
} as const satisfies PluginAuthConfig;

export type ProxmoxPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	username?: string;
	key?: string;
	hooks?: ProxmoxPlugin<ProxmoxPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ProxmoxContext = CorsairPluginContext<
	typeof ProxmoxSchema,
	ProxmoxPluginOptions,
	undefined,
	typeof proxmoxAuthConfig
>;
export type ProxmoxBoundEndpoints = BindEndpoints<typeof endpoints>;
export type ProxmoxPlugin<T extends ProxmoxPluginOptions> = CorsairPlugin<
	'proxmox',
	typeof ProxmoxSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof proxmoxAuthConfig
>;

export { endpointSchemas as proxmoxEndpointSchemas };
export {
	proxmoxEndpointInputSchemas,
	proxmoxEndpointOutputSchemas,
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

export function proxmox<const T extends ProxmoxPluginOptions>(
	incoming: ProxmoxPluginOptions & T = {} as ProxmoxPluginOptions & T,
): ProxmoxPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'proxmox',
		authConfig: proxmoxAuthConfig,
		schema: ProxmoxSchema,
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
			ctx: KeyBuilderContext<ProxmoxPluginOptions, typeof proxmoxAuthConfig>,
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
				throw new AuthMissingError('proxmox', 'base_url');
			if (!username || /[^!-~]/.test(username))
				throw new AuthMissingError('proxmox', 'username');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('proxmox', 'api_key');
			return JSON.stringify({ baseUrl, username, key });
		},
	};
}
