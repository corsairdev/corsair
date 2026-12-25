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
import { RezdySchema } from './schema';

export const rezdyAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type RezdyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: RezdyPlugin<RezdyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type RezdyContext = CorsairPluginContext<
	typeof RezdySchema,
	RezdyPluginOptions,
	undefined,
	typeof rezdyAuthConfig
>;
export type RezdyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type RezdyPlugin<T extends RezdyPluginOptions> = CorsairPlugin<
	'rezdy',
	typeof RezdySchema,
	typeof endpoints,
	never,
	T,
	'api_key',
	typeof rezdyAuthConfig
>;

export { endpointSchemas as rezdyEndpointSchemas };
export {
	rezdyEndpointInputSchemas,
	rezdyEndpointOutputSchemas,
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

export function rezdy<const T extends RezdyPluginOptions>(
	incoming: RezdyPluginOptions & T = {} as RezdyPluginOptions & T,
): RezdyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'rezdy',
		authConfig: rezdyAuthConfig,
		schema: RezdySchema,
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
			ctx: KeyBuilderContext<RezdyPluginOptions, typeof rezdyAuthConfig>,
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
				throw new AuthMissingError('rezdy', 'api_key');
			return JSON.stringify({ key });
		},
	};
}
