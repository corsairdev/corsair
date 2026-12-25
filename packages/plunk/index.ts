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
import { PlunkSchema } from './schema';

export const plunkAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type PlunkPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	key?: string;
	hooks?: PlunkPlugin<PlunkPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PlunkContext = CorsairPluginContext<
	typeof PlunkSchema,
	PlunkPluginOptions,
	undefined,
	typeof plunkAuthConfig
>;
export type PlunkBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PlunkPlugin<T extends PlunkPluginOptions> = CorsairPlugin<
	'plunk',
	typeof PlunkSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof plunkAuthConfig
>;

export { endpointSchemas as plunkEndpointSchemas };
export {
	plunkEndpointInputSchemas,
	plunkEndpointOutputSchemas,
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

export function plunk<const T extends PlunkPluginOptions>(
	incoming: PlunkPluginOptions & T = {} as PlunkPluginOptions & T,
): PlunkPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'plunk',
		authConfig: plunkAuthConfig,
		schema: PlunkSchema,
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
			ctx: KeyBuilderContext<PlunkPluginOptions, typeof plunkAuthConfig>,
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
			// For the default account the options name the server. Its stored key must not go to the hosted service instead.
			if (fallback && stored.key && !stored.baseUrl && options.baseUrl)
				throw new AuthMissingError('plunk', 'base_url');
			if (baseUrl && /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('plunk', 'base_url');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('plunk', 'api_key');
			return JSON.stringify({ baseUrl, key });
		},
	};
}
