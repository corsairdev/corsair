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
import { KrispSchema } from './schema';

export const krispAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type KrispPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: KrispPlugin<KrispPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type KrispContext = CorsairPluginContext<
	typeof KrispSchema,
	KrispPluginOptions,
	undefined,
	typeof krispAuthConfig
>;
export type KrispBoundEndpoints = BindEndpoints<typeof endpoints>;
export type KrispPlugin<T extends KrispPluginOptions> = CorsairPlugin<
	'krisp',
	typeof KrispSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof krispAuthConfig
>;

export { endpointSchemas as krispEndpointSchemas };
export {
	krispEndpointInputSchemas,
	krispEndpointOutputSchemas,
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

export function krisp<const T extends KrispPluginOptions>(
	incoming: KrispPluginOptions & T = {} as KrispPluginOptions & T,
): KrispPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'krisp',
		authConfig: krispAuthConfig,
		schema: KrispSchema,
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
			ctx: KeyBuilderContext<KrispPluginOptions, typeof krispAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('krisp', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
