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
import { WetravelSchema } from './schema';

export const wetravelAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type WetravelPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: WetravelPlugin<WetravelPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type WetravelContext = CorsairPluginContext<
	typeof WetravelSchema,
	WetravelPluginOptions,
	undefined,
	typeof wetravelAuthConfig
>;
export type WetravelBoundEndpoints = BindEndpoints<typeof endpoints>;
export type WetravelPlugin<T extends WetravelPluginOptions> = CorsairPlugin<
	'wetravel',
	typeof WetravelSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof wetravelAuthConfig
>;

export { endpointSchemas as wetravelEndpointSchemas };
export {
	wetravelEndpointInputSchemas,
	wetravelEndpointOutputSchemas,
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

export function wetravel<const T extends WetravelPluginOptions>(
	incoming: WetravelPluginOptions & T = {} as WetravelPluginOptions & T,
): WetravelPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'wetravel',
		authConfig: wetravelAuthConfig,
		schema: WetravelSchema,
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
			ctx: KeyBuilderContext<WetravelPluginOptions, typeof wetravelAuthConfig>,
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
				throw new AuthMissingError('wetravel', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
