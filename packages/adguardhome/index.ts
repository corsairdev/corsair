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
import { AdGuardHomeSchema } from './schema';

export const adguardhomeAuthConfig = {
	api_key: { account: ['base_url', 'username'] as const },
} as const satisfies PluginAuthConfig;

export type AdGuardHomePluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	username?: string;
	key?: string;
	hooks?: AdGuardHomePlugin<AdGuardHomePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type AdGuardHomeContext = CorsairPluginContext<
	typeof AdGuardHomeSchema,
	AdGuardHomePluginOptions,
	undefined,
	typeof adguardhomeAuthConfig
>;
export type AdGuardHomeBoundEndpoints = BindEndpoints<typeof endpoints>;
export type AdGuardHomePlugin<T extends AdGuardHomePluginOptions> =
	CorsairPlugin<
		'adguardhome',
		typeof AdGuardHomeSchema,
		typeof endpoints,
		never,
		T,
		'api_key',
		typeof adguardhomeAuthConfig
	>;

export { endpointSchemas as adguardhomeEndpointSchemas };
export {
	adguardhomeEndpointInputSchemas,
	adguardhomeEndpointOutputSchemas,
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

export function adguardhome<const T extends AdGuardHomePluginOptions>(
	incoming: AdGuardHomePluginOptions & T = {} as AdGuardHomePluginOptions & T,
): AdGuardHomePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'adguardhome',
		authConfig: adguardhomeAuthConfig,
		schema: AdGuardHomeSchema,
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
				AdGuardHomePluginOptions,
				typeof adguardhomeAuthConfig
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
				throw new AuthMissingError('adguardhome', 'base_url');
			if (!username || /[\p{Cc}:]/u.test(username))
				throw new AuthMissingError('adguardhome', 'username');
			if (!key || /\p{Cc}/u.test(key))
				throw new AuthMissingError('adguardhome', 'api_key');
			return JSON.stringify({ baseUrl, username, key });
		},
	};
}
