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
import { BudibaseSchema } from './schema';

export const budibaseAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type BudibasePluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	key?: string;
	hooks?: BudibasePlugin<BudibasePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BudibaseContext = CorsairPluginContext<
	typeof BudibaseSchema,
	BudibasePluginOptions,
	undefined,
	typeof budibaseAuthConfig
>;
export type BudibaseBoundEndpoints = BindEndpoints<typeof endpoints>;
export type BudibasePlugin<T extends BudibasePluginOptions> = CorsairPlugin<
	'budibase',
	typeof BudibaseSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof budibaseAuthConfig
>;

export { endpointSchemas as budibaseEndpointSchemas };
export {
	budibaseEndpointInputSchemas,
	budibaseEndpointOutputSchemas,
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

export function budibase<const T extends BudibasePluginOptions>(
	incoming: BudibasePluginOptions & T = {} as BudibasePluginOptions & T,
): BudibasePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'budibase',
		authConfig: budibaseAuthConfig,
		schema: BudibaseSchema,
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
			ctx: KeyBuilderContext<BudibasePluginOptions, typeof budibaseAuthConfig>,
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
				throw new AuthMissingError('budibase', 'base_url');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('budibase', 'api_key');
			return JSON.stringify({ baseUrl, key });
		},
	};
}
