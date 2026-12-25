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
import { CrelateSchema } from './schema';

export const crelateAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type CrelatePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: CrelatePlugin<CrelatePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type CrelateContext = CorsairPluginContext<
	typeof CrelateSchema,
	CrelatePluginOptions,
	undefined,
	typeof crelateAuthConfig
>;
export type CrelateBoundEndpoints = BindEndpoints<typeof endpoints>;
export type CrelatePlugin<T extends CrelatePluginOptions> = CorsairPlugin<
	'crelate',
	typeof CrelateSchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof crelateAuthConfig
>;

export { endpointSchemas as crelateEndpointSchemas };
export {
	crelateEndpointInputSchemas,
	crelateEndpointOutputSchemas,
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

export function crelate<const T extends CrelatePluginOptions>(
	incoming: CrelatePluginOptions & T = {} as CrelatePluginOptions & T,
): CrelatePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'crelate',
		authConfig: crelateAuthConfig,
		schema: CrelateSchema,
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
			ctx: KeyBuilderContext<CrelatePluginOptions, typeof crelateAuthConfig>,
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
				throw new AuthMissingError('crelate', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
