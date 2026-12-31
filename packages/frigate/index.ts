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
import { FrigateSchema } from './schema';

export const frigateAuthConfig = {
	api_key: { account: ['base_url', 'username'] as const },
} as const satisfies PluginAuthConfig;

export type FrigatePluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	username?: string;
	key?: string;
	hooks?: FrigatePlugin<FrigatePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type FrigateContext = CorsairPluginContext<
	typeof FrigateSchema,
	FrigatePluginOptions,
	undefined,
	typeof frigateAuthConfig
>;
export type FrigateBoundEndpoints = BindEndpoints<typeof endpoints>;
export type FrigatePlugin<T extends FrigatePluginOptions> = CorsairPlugin<
	'frigate',
	typeof FrigateSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof frigateAuthConfig
>;

export { endpointSchemas as frigateEndpointSchemas };
export {
	frigateEndpointInputSchemas,
	frigateEndpointOutputSchemas,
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

export function frigate<const T extends FrigatePluginOptions>(
	incoming: FrigatePluginOptions & T = {} as FrigatePluginOptions & T,
): FrigatePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'frigate',
		authConfig: frigateAuthConfig,
		schema: FrigateSchema,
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
			ctx: KeyBuilderContext<FrigatePluginOptions, typeof frigateAuthConfig>,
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
				throw new AuthMissingError('frigate', 'base_url');
			if (!username || /\p{Cc}/u.test(username))
				throw new AuthMissingError('frigate', 'username');
			if (!key || /\p{Cc}/u.test(key))
				throw new AuthMissingError('frigate', 'api_key');
			return JSON.stringify({ baseUrl, username, key });
		},
	};
}
