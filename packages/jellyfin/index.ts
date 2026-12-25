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
import { JellyfinSchema } from './schema';

export const jellyfinAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type JellyfinPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	key?: string;
	hooks?: JellyfinPlugin<JellyfinPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type JellyfinContext = CorsairPluginContext<
	typeof JellyfinSchema,
	JellyfinPluginOptions,
	undefined,
	typeof jellyfinAuthConfig
>;
export type JellyfinBoundEndpoints = BindEndpoints<typeof endpoints>;
export type JellyfinPlugin<T extends JellyfinPluginOptions> = CorsairPlugin<
	'jellyfin',
	typeof JellyfinSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof jellyfinAuthConfig
>;

export { endpointSchemas as jellyfinEndpointSchemas };
export {
	jellyfinEndpointInputSchemas,
	jellyfinEndpointOutputSchemas,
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

export function jellyfin<const T extends JellyfinPluginOptions>(
	incoming: JellyfinPluginOptions & T = {} as JellyfinPluginOptions & T,
): JellyfinPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'jellyfin',
		authConfig: jellyfinAuthConfig,
		schema: JellyfinSchema,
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
			ctx: KeyBuilderContext<JellyfinPluginOptions, typeof jellyfinAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, key } = inline ? options : stored;
			if (!baseUrl || /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('jellyfin', 'base_url');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('jellyfin', 'api_key');
			return JSON.stringify({ baseUrl, key });
		},
	};
}
